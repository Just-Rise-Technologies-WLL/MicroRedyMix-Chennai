import os
import cv2

ASSETS_DIR = "src/assets"
CLIENT_LOGOS_DIR = "public/client-logos"

SECTION_IMAGES = [
    "concrete_plant_hero.png",
    "concrete_fleet.png",
    "concrete_structure.png",
    "concrete_design.png",
    "concrete_pour.png",
]


def optimize_src_assets():
    before_total = 0
    after_total = 0

    for fname in SECTION_IMAGES:
        src = os.path.join(ASSETS_DIR, fname)
        if not os.path.exists(src):
            continue
        before_total += os.path.getsize(src)
        img = cv2.imread(src, cv2.IMREAD_UNCHANGED)
        if img is None:
            continue
        h, w = img.shape[:2]
        if w > 1200:
            new_w = 1200
            new_h = int(round(h * (1200 / w)))
            img = cv2.resize(img, (new_w, new_h), interpolation=cv2.INTER_AREA)
        out = os.path.join(ASSETS_DIR, os.path.splitext(fname)[0] + ".webp")
        cv2.imwrite(out, img, [int(cv2.IMWRITE_WEBP_QUALITY), 82])
        after_total += os.path.getsize(out)

    # Also create crisp WebP version of logo.png (preserving alpha channel)
    logo_src = os.path.join(ASSETS_DIR, "logo.png")
    if os.path.exists(logo_src):
        before_total += os.path.getsize(logo_src)
        logo_img = cv2.imread(logo_src, cv2.IMREAD_UNCHANGED)
        logo_out = os.path.join(ASSETS_DIR, "logo.webp")
        cv2.imwrite(logo_out, logo_img, [int(cv2.IMWRITE_WEBP_QUALITY), 92])
        after_total += os.path.getsize(logo_out)

    print(
        f"src/assets optimized: {before_total / 1024:.1f} KB -> {after_total / 1024:.1f} KB "
        f"({(1 - after_total / max(1, before_total)) * 100:.1f}% reduction)"
    )


def optimize_client_logos():
    if not os.path.exists(CLIENT_LOGOS_DIR):
        return
    before_total = 0
    after_total = 0
    for fname in sorted(os.listdir(CLIENT_LOGOS_DIR)):
        if not fname.endswith(".png"):
            continue
        src = os.path.join(CLIENT_LOGOS_DIR, fname)
        before_total += os.path.getsize(src)
        img = cv2.imread(src, cv2.IMREAD_UNCHANGED)
        if img is None:
            continue
        out = os.path.join(CLIENT_LOGOS_DIR, os.path.splitext(fname)[0] + ".webp")
        cv2.imwrite(out, img, [int(cv2.IMWRITE_WEBP_QUALITY), 85])
        after_total += os.path.getsize(out)
        os.remove(src)

    print(
        f"public/client-logos optimized: {before_total / 1024:.1f} KB -> {after_total / 1024:.1f} KB "
        f"({(1 - after_total / max(1, before_total)) * 100:.1f}% reduction)"
    )


if __name__ == "__main__":
    optimize_src_assets()
    optimize_client_logos()
