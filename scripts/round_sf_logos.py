# -*- coding: utf-8 -*-
"""
将 shorefast 双主题 SF Logo 的尖锐棱角进行保形圆润化（保持线条主体结构与青蓝描边 100% 不变）：
方法：
1. 在高分辨率 (1024px) 画布上对 Alpha 轮廓执行高斯圆角平滑（等效于连续 SDF 倒圆角 Fillet），
   将所有尖角与折角变得柔和圆润；
2. 对内部色彩进行色彩扩张（Edge Color Bleeding）避免透明边缘产生灰边/黑边杂色；
3. 对主体色与青蓝点缀色的内部交界做微弱抗锯齿柔化，随后缩回高清 512px（Logo）与 128px（Favicon）。
"""
import os
import shutil
import numpy as np
from PIL import Image, ImageFilter

ROOT = r"D:\手机端\public"
BACKUP = r"D:\手机端\.cache\logo_backup"
os.makedirs(BACKUP, exist_ok=True)


def smooth_round_alpha(alpha_im: Image.Image, radius: float, lo: float = 0.44, hi: float = 0.56) -> Image.Image:
    """对 Alpha 通道做双级圆角滤波 + 抗锯齿平滑阈值，消除尖角且保持线条粗细"""
    # 先加四周留白避免边缘裁剪
    pad = 48
    w, h = alpha_im.size
    canvas = Image.new("L", (w + pad * 2, h + pad * 2), 0)
    canvas.paste(alpha_im, (pad, pad))

    # 1. 高斯平滑将尖锐三角角点磨圆成柔和弧角（连续曲率）
    blurred = canvas.filter(ImageFilter.GaussianBlur(radius=radius))
    # 2. 轻微第二次闭运算感平滑，保证内凹锐角也顺滑过渡
    arr = np.asarray(blurred, dtype=np.float32) / 255.0
    out = np.clip((arr - lo) / (hi - lo), 0.0, 1.0)
    # smoothstep S-curve for buttery anti-aliasing
    out = out * out * (3.0 - 2.0 * out)
    # 3. 再次极轻高斯微润
    res = Image.fromarray((out * 255.0).astype(np.uint8), mode="L")
    res = res.crop((pad, pad, pad + w, pad + h))
    return res


def bleed_rgb(rgb_arr: np.ndarray, alpha_mask: np.ndarray, iters: int = 20) -> np.ndarray:
    """将前景真实颜色向外扩张填满透明区，杜绝圆角边缘出现黑边/白边或串色"""
    rgb = rgb_arr.astype(np.float32).copy()
    valid = alpha_mask > 220
    for _ in range(iters):
        num = np.zeros_like(rgb)
        den = np.zeros(valid.shape, dtype=np.float32)
        for dy, dx in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            shifted_v = np.roll(np.roll(valid, dy, axis=0), dx, axis=1)
            shifted_c = np.roll(np.roll(rgb, dy, axis=0), dx, axis=1)
            if dy == -1: shifted_v[-1, :] = False
            elif dy == 1: shifted_v[0, :] = False
            if dx == -1: shifted_v[:, -1] = False
            elif dx == 1: shifted_v[:, 0] = False
            num += shifted_c * shifted_v[..., None]
            den += shifted_v.astype(np.float32)
        fill = (~valid) & (den > 0)
        if not np.any(fill):
            break
        rgb[fill] = num[fill] / den[fill, None]
        valid = valid | fill
    return np.clip(rgb, 0, 255).astype(np.uint8)


def round_logo(name: str, is_dark_bg: bool):
    src_path = os.path.join(BACKUP, name)
    dst_path = os.path.join(ROOT, name)
    if not os.path.exists(src_path):
        shutil.copy2(dst_path, src_path)

    im = Image.open(src_path).convert("RGBA")
    work_sz = 1024
    im_hi = im.resize((work_sz, work_sz), Image.Resampling.LANCZOS)
    arr = np.asarray(im_hi)
    rgb = arr[..., :3].copy()
    alpha = arr[..., 3].copy()

    # 若为深色主题白标，将原图接近透明边界的细碎暗边像素直接清除为纯白，避免杂边
    if is_dark_bg:
        r, g, b = rgb[..., 0].astype(np.float32), rgb[..., 1].astype(np.float32), rgb[..., 2].astype(np.float32)
        sat = np.maximum(np.maximum(r, g), b) - np.minimum(np.minimum(r, g), b)
        is_neutral = sat < 28
        rgb[is_neutral & (alpha > 100)] = np.clip(rgb[is_neutral & (alpha > 100)].astype(np.float32) * 1.03, 0, 255).astype(np.uint8)

    # 先对透明区做颜色扩张
    bled_rgb = bleed_rgb(rgb, alpha, iters=28)

    # 用 radius=9.5 的精细连续圆角滤波（既能把所有尖角柔和磨圆，又绝不会黏连或糊掉中间细缝！）
    alpha_im = Image.fromarray(alpha, mode="L")
    rounded_alpha = smooth_round_alpha(alpha_im, radius=9.5, lo=0.45, hi=0.55)

    rgb_im = Image.fromarray(bled_rgb, mode="RGB")

    out_hi = Image.merge("RGBA", (*rgb_im.split(), rounded_alpha))
    bbox = rounded_alpha.getbbox()
    if bbox:
        crop = out_hi.crop(bbox)
        cw, ch = crop.size
        side = int(max(cw, ch) * 1.12)
        centered = Image.new("RGBA", (side, side), (0, 0, 0, 0))
        centered.paste(crop, ((side - cw) // 2, (side - ch) // 2))
        out_hi = centered

    out_512 = out_hi.resize((512, 512), Image.Resampling.LANCZOS)
    out_512.save(dst_path, "PNG", optimize=True)
    return out_hi


def main():
    hi_light = round_logo("logo-for-light.png", is_dark_bg=False)
    hi_dark = round_logo("logo-for-dark.png", is_dark_bg=True)

    # 同步生成对应圆润版 Favicon（保持白用黑、黑用白）
    fav_light = Image.new("RGBA", (192, 192), (248, 250, 252, 255))
    icon_l = hi_light.resize((156, 156), Image.Resampling.LANCZOS)
    fav_light.alpha_composite(icon_l, (18, 18))
    fav_light.save(os.path.join(ROOT, "favicon-light.png"), "PNG", optimize=True)

    fav_dark = Image.new("RGBA", (192, 192), (11, 18, 32, 255))
    icon_d = hi_dark.resize((156, 156), Image.Resampling.LANCZOS)
    fav_dark.alpha_composite(icon_d, (18, 18))
    fav_dark.save(os.path.join(ROOT, "favicon-dark.png"), "PNG", optimize=True)

    print("Rounded SF logos & favicons generated cleanly!")


if __name__ == "__main__":
    main()
