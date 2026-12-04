import os
import cv2
import numpy as np

# Exact Official Hex Codes in OpenCV BGR order:
# Green  #2B4226 -> RGB(43, 66, 38)   -> BGR(38, 66, 43)
# Orange #F78C2A -> RGB(247, 140, 42) -> BGR(42, 140, 247)
EXACT_GREEN_BGR = np.array([38.0, 66.0, 43.0], dtype=np.float32)
EXACT_ORANGE_BGR = np.array([42.0, 140.0, 247.0], dtype=np.float32)
WHITE_BGR = np.array([255.0, 255.0, 255.0], dtype=np.float32)


def recolor_logo_exact(path_in, path_out_webp=None, path_out_png=None):
    img = cv2.imread(path_in, cv2.IMREAD_UNCHANGED)
    if img is None:
        raise FileNotFoundError(f"Could not read {path_in}")

    has_alpha = img.shape[2] == 4
    bgr = img[:, :, :3].astype(np.float32)
    alpha = img[:, :, 3].astype(np.float32) if has_alpha else np.full(img.shape[:2], 255.0, dtype=np.float32)

    b, g, r = bgr[:, :, 0], bgr[:, :, 1], bgr[:, :, 2]
    lum = 0.114 * b + 0.587 * g + 0.299 * r

    # 1. Warm / Orange pixels (Red is dominant over Blue by > 55): map smoothly between #F78C2A and White
    orange_mask = ((r - b) > 55.0) & (alpha > 5.0)
    # Base orange luminance is ~160; map [155..255] -> [0..1] toward white so anti-aliased white letters stay crisp!
    t_orange = np.clip((lum - 158.0) / (255.0 - 158.0), 0.0, 1.0)
    mapped_orange = EXACT_ORANGE_BGR[None, None, :] * (1.0 - t_orange[:, :, None]) + WHITE_BGR[None, None, :] * t_orange[:, :, None]
    bgr[orange_mask] = mapped_orange[orange_mask]

    # 2. Dark / Green / Gray pixels (Non-orange & darker than near-white): map smoothly between #2B4226 and White
    dark_mask = (~orange_mask) & (lum < 235.0) & (alpha > 5.0)
    t_green = np.clip((lum - 56.0) / (235.0 - 56.0), 0.0, 1.0)
    mapped_green = EXACT_GREEN_BGR[None, None, :] * (1.0 - t_green[:, :, None]) + WHITE_BGR[None, None, :] * t_green[:, :, None]
    bgr[dark_mask] = mapped_green[dark_mask]

    if has_alpha:
        out = np.dstack([np.clip(bgr, 0, 255).astype(np.uint8), np.clip(alpha, 0, 255).astype(np.uint8)])
    else:
        out = np.clip(bgr, 0, 255).astype(np.uint8)

    if path_out_png:
        cv2.imwrite(path_out_png, out)
        print(f"Saved exact #2B4226 / #F78C2A PNG: {path_out_png}")
    if path_out_webp:
        cv2.imwrite(path_out_webp, out, [int(cv2.IMWRITE_WEBP_QUALITY), 95])
        print(f"Saved exact #2B4226 / #F78C2A WebP: {path_out_webp}")


if __name__ == "__main__":
    if os.path.exists("src/assets/logo.webp"):
        recolor_logo_exact(
            "src/assets/logo.webp",
            path_out_webp="src/assets/logo.webp"
        )
    if os.path.exists("public/favicon.png"):
        recolor_logo_exact(
            "public/favicon.png",
            path_out_png="public/favicon.png"
        )
