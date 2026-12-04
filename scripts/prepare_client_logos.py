import os
import re
import json
import shutil
import cv2
import numpy as np

SRC_DIRS = ["Client Logo", "New logo"]
OUT_DIR = "public/client-logos"

SKIP_FILES = {
    "thumb.avif",
    "Chirakkal logo jpg.png",
    "VR FOUNDATION LOGO.jpg",
    "gv builders logo.webp",
}

BRAND_NAMES = {
    "ADITH VALUE HOMES.jpg": "Adith Value Homes",
    "ATHIRA HOMES.png": "Adhera Homes Pvt Ltd",
    "AceLogo.Black-01.jpg": "ACE Structural Engineering",
    "BSM CONSTRUCTION LOGO.jpeg": "BSM Construction",
    "Chirakkal-logo-SVG.svg": "Chirakkal",
    "DEEJOS LOGO.png": "Deejos",
    "GREEN HOMES LOGO.jpg": "Green Homes",
    "IMPACT HOMES LOGO.png": "Impact Homes",
    "JN INFRA SOLUTIONS LOGO.jpg": "JN Infra Solutions",
    "JSW ONE HOMES LOGO.png": "JSW One Homes",
    "Macc-Logo-Png.png": "Macc",
    "PATSON LOGO.jpg": "Patson",
    "PRIYA CONSTRUCTION LOGO.jpg": "Priya Construction",
    "ROYAL CONSTRUCTION LOGO.png": "Royal Constructions",
    "SREE INFRASTRUCTURE.png": "Sree Infrastructure",
    "SREE SAI FOUNDATIONS LOGO.jpg": "Sree Sai Foundations",
    "SSBC LOGO.png": "SSBC",
    "SURYA FOUNDATION LOGO.png": "Surya Foundation",
    "TRANSGLOBAL LOGO.png": "TransGlobal",
    "VISALAM HOMES LOGO.png": "Visalam Homes",
    "VISTA LOGO.png": "Vista",
    "VR FOUNDATION LOGO.png": "VR Foundation",
    "amudha_civil_construction___india_logo.jpg": "Amudha Civil Construction",
    "anushh builders.jpg": "Anushh Builders",
    "brick n bolt logo.jpg": "Brick & Bolt",
    "chakran-logo.png": "Chakran",
    "cubes-infrastructure-Logo.jpg": "Cubes Infrastructure",
    "fairlan homes logo.jpg": "Fairland Homes",
    "falcon cinstruction logo.png": "Falcon Constructions",
    "gv builders logo.png": "GV Builders & Developers",
    "madras bricks.jpg": "Madras Bricks",
    "narain promoters.jpg": "Narain Promoters",
    "sai shruthilaya construction.jpg": "Sai Shruthilaya Construction",
    "sarvaam constractions.jpg": "Sarvaam Constructions",
    "space age infra logo.png": "Space Age Infra",
}


def slugify(name):
    s = name.lower()
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s


def normalize_near_white(bgr, min_channel=246):
    """Snaps near-white off-white backgrounds (e.g. #FBF9FA) cleanly to #FFFFFF."""
    near_white = (bgr[:, :, 0] >= min_channel) & (bgr[:, :, 1] >= min_channel) & (bgr[:, :, 2] >= min_channel)
    out = bgr.copy()
    out[near_white] = [255, 255, 255]
    return out


def trim_near_white(bgr, threshold=245):
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    mask = gray < threshold
    coords = np.argwhere(mask)
    if coords.size == 0:
        return bgr
    y0, x0 = coords.min(axis=0)
    y1, x1 = coords.max(axis=0) + 1
    h, w = bgr.shape[:2]
    pad_x = max(4, int((x1 - x0) * 0.04))
    pad_y = max(4, int((y1 - y0) * 0.04))
    x0 = max(0, x0 - pad_x)
    y0 = max(0, y0 - pad_y)
    x1 = min(w, x1 + pad_x)
    y1 = min(h, y1 + pad_y)
    return bgr[y0:y1, x0:x1]


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    for existing in os.listdir(OUT_DIR):
        os.remove(os.path.join(OUT_DIR, existing))

    manifest = []

    for src_dir in SRC_DIRS:
        if not os.path.exists(src_dir):
            continue
        for fname in sorted(os.listdir(src_dir)):
            if fname in SKIP_FILES or fname.startswith("."):
                continue
            src_path = os.path.join(src_dir, fname)
            if not os.path.isfile(src_path):
                continue

            brand = BRAND_NAMES.get(fname, os.path.splitext(fname)[0].title())
            slug = slugify(brand)
            ext = os.path.splitext(fname)[1].lower()

            if ext == ".svg":
                out_name = f"{slug}.svg"
                shutil.copy2(src_path, os.path.join(OUT_DIR, out_name))
                manifest.append({"name": brand, "src": f"/client-logos/{out_name}"})
                continue

            img = cv2.imread(src_path, cv2.IMREAD_UNCHANGED)
            if img is None:
                print(f"Warning: could not read {src_path}")
                continue

            if img.ndim == 2:
                bgr = cv2.cvtColor(img, cv2.COLOR_GRAY2BGR)
            elif img.shape[2] == 4:
                alpha = img[:, :, 3:4].astype(np.float32) / 255.0
                fg = img[:, :, :3].astype(np.float32)
                white = np.full_like(fg, 255.0)
                bgr = np.clip(fg * alpha + white * (1.0 - alpha), 0, 255).astype(np.uint8)
            else:
                bgr = img[:, :, :3]

            bgr = normalize_near_white(bgr)
            trimmed = trim_near_white(bgr)

            th, tw = trimmed.shape[:2]
            max_w, max_h = 420, 240
            scale = min(1.0, max_w / max(1, tw), max_h / max(1, th))
            if scale < 1.0:
                new_w = max(1, int(round(tw * scale)))
                new_h = max(1, int(round(th * scale)))
                trimmed = cv2.resize(trimmed, (new_w, new_h), interpolation=cv2.INTER_AREA)

            out_name = f"{slug}.webp"
            cv2.imwrite(os.path.join(OUT_DIR, out_name), trimmed, [int(cv2.IMWRITE_WEBP_QUALITY), 85])
            manifest.append({"name": brand, "src": f"/client-logos/{out_name}"})

    manifest.sort(key=lambda x: x["name"].lower())
    print(f"Prepared {len(manifest)} unique client logos in '{OUT_DIR}'.")
    print(json.dumps(manifest, indent=2))


if __name__ == "__main__":
    main()
