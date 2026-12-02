import os
import cv2
import numpy as np


def recolor_gray_to_olive(path_in, path_out_webp=None, path_out_png=None):
    img = cv2.imread(path_in, cv2.IMREAD_UNCHANGED)
    if img is None:
        raise FileNotFoundError(f"Could not read {path_in}")

    has_alpha = img.shape[2] == 4
    bgr = img[:, :, :3].astype(np.float32)
    alpha = img[:, :, 3].astype(np.float32) if has_alpha else np.full(img.shape[:2], 255.0, dtype=np.float32)

    # Identify low-saturation dark/mid gray pixels (M arch, MICRO box, TM outline)
    # while leaving vibrant orange (CONCRETE / C) and pure white letters untouched!
    max_c = np.max(bgr, axis=2)
    min_c = np.min(bgr, axis=2)
    sat = max_c - min_c
    lum = 0.114 * bgr[:, :, 0] + 0.587 * bgr[:, :, 1] + 0.299 * bgr[:, :, 2]

    # Gray pixels have low saturation (< 38) and luminance < 220
    gray_mask = (sat < 38.0) & (lum < 220.0) & (alpha > 5.0)

    # Map luminance smoothly between Deep Olive (#263E23 -> BGR 35, 62, 38) and White (255, 255, 255)
    # so anti-aliased edges against white stay 100% smooth without halos!
    # Original dark gray lum is ~44; map lum [44..220] -> t [0..1]
    t = np.clip((lum - 44.0) / (220.0 - 44.0), 0.0, 1.0)
    olive_bgr = np.array([35.0, 64.0, 40.0], dtype=np.float32)  # RGB(40, 64, 35) = Rich Dark Olive Green #284023
    white_bgr = np.array([255.0, 255.0, 255.0], dtype=np.float32)

    mapped = olive_bgr[None, None, :] * (1.0 - t[:, :, None]) + white_bgr[None, None, :] * t[:, :, None]
    bgr[gray_mask] = mapped[gray_mask]

    if has_alpha:
        out = np.dstack([np.clip(bgr, 0, 255).astype(np.uint8), np.clip(alpha, 0, 255).astype(np.uint8)])
    else:
        out = np.clip(bgr, 0, 255).astype(np.uint8)

    if path_out_png:
        cv2.imwrite(path_out_png, out)
        print(f"Saved olive PNG: {path_out_png}")
    if path_out_webp:
        cv2.imwrite(path_out_webp, out, [int(cv2.IMWRITE_WEBP_QUALITY), 94])
        print(f"Saved olive WebP: {path_out_webp}")


if __name__ == "__main__":
    if os.path.exists("src/assets/logo.png"):
        recolor_gray_to_olive(
            "src/assets/logo.png",
            path_out_webp="src/assets/logo.webp",
            path_out_png="src/assets/logo.png"
        )
    if os.path.exists("public/favicon.png"):
        recolor_gray_to_olive(
            "public/favicon.png",
            path_out_png="public/favicon.png"
        )
