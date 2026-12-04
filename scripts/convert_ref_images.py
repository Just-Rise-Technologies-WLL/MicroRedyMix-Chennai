import os
import glob
import cv2
import numpy as np

REF_DIR = "Ref Image"
ASSETS_DIR = "src/assets"

MAPPING = [
    ("WhatsApp Image 2026-11-29 at 13.16.47 (2).jpeg", "real_batching_plant.webp", 1200),
    ("Matching white concrete mixer drums.png", "real_site_mixers.webp", 1200),
    ("WhatsApp Image 2026-11-29 at 13.16.48 (3).jpeg", "real_testing_lab.webp", 1200),
    ("WhatsApp Image 2026-11-29 at 13.16.48 (2).jpeg", "real_site_pumping.webp", 1280),
    ("WhatsApp Image 2026-11-29 at 13.16.47.jpeg", "real_fleet_yard.webp", 1200),
    ("WhatsApp Image 2026-11-29 at 13.16.47 (1).jpeg", "real_jcb_ramp.webp", 1100),
    ("Covered aggregate storage bays.jpg", "real_aggregate_bays.webp", 1100),
]

OLD_AI_PATTERNS = [
    "concrete_plant_hero.*",
    "concrete_fleet.*",
    "concrete_structure.*",
    "concrete_design.*",
    "concrete_pour.*",
]


def build_og_share(fleet_img_path, logo_path, out_path="public/og_share.png"):
    """Builds a clean 1200x630 OpenGraph preview card using the real fleet photo + Dark Olive banner."""
    W, H = 1200, 630
    img = cv2.imread(fleet_img_path)
    if img is None:
        return
    ih, iw = img.shape[:2]
    scale = max(W / iw, H / ih)
    nw, nh = int(round(iw * scale)), int(round(ih * scale))
    resized = cv2.resize(img, (nw, nh), interpolation=cv2.INTER_AREA)
    x0 = (nw - W) // 2
    y0 = max(0, int((nh - H) * 0.42))
    canvas = resized[y0:y0 + H, x0:x0 + W].copy().astype(np.float32)

    # Add subtle bottom Dark Olive (#2B4226 -> BGR 38, 66, 43) gradient bar for brand strip
    yy = np.linspace(0.0, 1.0, H)[:, None]
    grad_alpha = np.clip((yy - 0.58) / 0.42, 0.0, 1.0) * 0.92
    olive_bar = np.array([38.0, 66.0, 43.0], dtype=np.float32)  # BGR for #2B4226
    canvas = canvas * (1.0 - grad_alpha[:, :, None]) + olive_bar * grad_alpha[:, :, None]
    out = np.clip(canvas, 0, 255).astype(np.uint8)

    # Bottom orange (#F78C2A -> BGR 42, 140, 247) accent line
    cv2.rectangle(out, (0, H - 8), (W, H), (42, 140, 247), -1)

    # Composite white frosted pill with official olive-orange logo in bottom-left
    if os.path.exists(logo_path):
        logo = cv2.imread(logo_path, cv2.IMREAD_UNCHANGED)
        if logo is not None and logo.shape[2] == 4:
            lh, lw = logo.shape[:2]
            target_lw = 340
            target_lh = int(round(lh * (target_lw / lw)))
            lres = cv2.resize(logo, (target_lw, target_lh), interpolation=cv2.INTER_AREA)

            px0, py0 = 44, H - target_lh - 54
            px1, py1 = px0 + target_lw + 32, py0 + target_lh + 24
            overlay = out.copy()
            cv2.rectangle(overlay, (px0, py0), (px1, py1), (255, 255, 255), -1)
            out = cv2.addWeighted(overlay, 0.95, out, 0.05, 0)

            alpha = lres[:, :, 3:4].astype(np.float32) / 255.0
            lx, ly = px0 + 16, py0 + 12
            roi = out[ly:ly + target_lh, lx:lx + target_lw].astype(np.float32)
            out[ly:ly + target_lh, lx:lx + target_lw] = np.clip(
                roi * (1.0 - alpha) + lres[:, :, :3].astype(np.float32) * alpha,
                0, 255
            ).astype(np.uint8)

    cv2.putText(
        out,
        "ISO 9001:2015 Ready-Mix Concrete | Chennai",
        (435, H - 64),
        cv2.FONT_HERSHEY_DUPLEX,
        0.88,
        (255, 255, 255),
        2,
        cv2.LINE_AA,
    )
    cv2.putText(
        out,
        "www.microreadymixconcrete.com  |  +91 75502 53167",
        (435, H - 30),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.72,
        (42, 140, 247),
        2,
        cv2.LINE_AA,
    )

    cv2.imwrite(out_path, out, [int(cv2.IMWRITE_PNG_COMPRESSION), 6])
    print(f"Updated OpenGraph card: {out_path} ({os.path.getsize(out_path) / 1024:.1f} KB)")


def main():
    os.makedirs(ASSETS_DIR, exist_ok=True)
    total_kb = 0.0

    for src_name, dst_name, max_w in MAPPING:
        src_path = os.path.join(REF_DIR, src_name)
        if not os.path.exists(src_path):
            raise FileNotFoundError(f"Missing Ref Image: {src_path}")
        img = cv2.imread(src_path)
        if img is None:
            raise RuntimeError(f"Failed to decode: {src_path}")
        h, w = img.shape[:2]
        if w > max_w:
            nh = int(round(h * (max_w / w)))
            img = cv2.resize(img, (max_w, nh), interpolation=cv2.INTER_AREA)
        dst_path = os.path.join(ASSETS_DIR, dst_name)
        cv2.imwrite(dst_path, img, [int(cv2.IMWRITE_WEBP_QUALITY), 84])
        kb = os.path.getsize(dst_path) / 1024.0
        total_kb += kb
        print(f"Saved {dst_path}: {kb:.1f} KB")

    # Build authentic og_share.png from the real fleet yard photo
    build_og_share(
        os.path.join(REF_DIR, "WhatsApp Image 2026-11-29 at 13.16.47.jpeg"),
        os.path.join(ASSETS_DIR, "logo.webp"),
        "public/og_share.png",
    )

    # Clean up unreferenced old AI images
    removed = 0
    for pattern in OLD_AI_PATTERNS:
        for old_f in glob.glob(os.path.join(ASSETS_DIR, pattern)):
            os.remove(old_f)
            removed += 1

    print(f"All 7 real photos converted ({total_kb:.1f} KB total); removed {removed} old AI image files.")


if __name__ == "__main__":
    main()
