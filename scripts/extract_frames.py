import os
import glob
import cv2
import numpy as np

SOURCE_VIDEO = "Ref Image/Truck_moving_forward_7c3902dc_1080p.mp4"
OUTPUT_HD_DIR = "public/video-frames"
OUTPUT_LOW_DIR = "public/video-frames-low"

HD_W, HD_H = 1280, 720
LOW_W, LOW_H = 480, 270
TOTAL_SCROLL_FRAMES = 180


def read_all_frames_resized(path, target_w, target_h):
    if not os.path.exists(path):
        raise FileNotFoundError(f"Missing video file: {path}")
    cap = cv2.VideoCapture(path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 24.0
    frames = []
    while cap.isOpened():
        ret, frame = cap.read()
        if not ret:
            break
        h, w = frame.shape[:2]
        src_ratio = w / h
        dst_ratio = target_w / target_h
        if src_ratio > dst_ratio:
            new_h = target_h
            new_w = int(round(target_h * src_ratio))
        else:
            new_w = target_w
            new_h = int(round(target_w / src_ratio))
        resized = cv2.resize(frame, (new_w, new_h), interpolation=cv2.INTER_AREA)
        x0 = (new_w - target_w) // 2
        y0 = (new_h - target_h) // 2
        cropped = resized[y0:y0 + target_h, x0:x0 + target_w]
        frames.append(cropped)
    cap.release()
    print(f"Loaded '{path}': {len(frames)} frames @ {fps:.2f} FPS")
    return frames


def sample_frame(frames, norm_pos):
    n = len(frames)
    pos = np.clip(norm_pos, 0.0, 1.0) * (n - 1)
    idx0 = int(np.floor(pos))
    idx1 = min(idx0 + 1, n - 1)
    frac = pos - idx0
    if frac < 1e-4 or idx0 == idx1:
        return frames[idx0]
    return cv2.addWeighted(frames[idx0], 1.0 - frac, frames[idx1], frac, 0.0)


def main():
    src_frames = read_all_frames_resized(SOURCE_VIDEO, HD_W, HD_H)
    if not src_frames:
        raise RuntimeError("Source video returned 0 frames.")

    os.makedirs(OUTPUT_HD_DIR, exist_ok=True)
    os.makedirs(OUTPUT_LOW_DIR, exist_ok=True)

    # Clean old JPG/WebP frames in both directories
    for folder in (OUTPUT_HD_DIR, OUTPUT_LOW_DIR):
        for old_file in glob.glob(os.path.join(folder, "frame_*.*")):
            os.remove(old_file)

    hd_bytes = 0
    low_bytes = 0

    for i in range(TOTAL_SCROLL_FRAMES):
        t = i / max(1, TOTAL_SCROLL_FRAMES - 1)
        frm = sample_frame(src_frames, t)
        idx = i + 1

        # Tier 2: HD WebP (1280x720, quality 76)
        hd_path = os.path.join(OUTPUT_HD_DIR, f"frame_{idx:03d}.webp")
        cv2.imwrite(hd_path, frm, [int(cv2.IMWRITE_WEBP_QUALITY), 76])
        hd_bytes += os.path.getsize(hd_path)

        # Tier 1: Fast Low-Res Proxy WebP (480x270, quality 50)
        low_frm = cv2.resize(frm, (LOW_W, LOW_H), interpolation=cv2.INTER_AREA)
        low_path = os.path.join(OUTPUT_LOW_DIR, f"frame_{idx:03d}.webp")
        cv2.imwrite(low_path, low_frm, [int(cv2.IMWRITE_WEBP_QUALITY), 50])
        low_bytes += os.path.getsize(low_path)

    print(
        f"Saved {TOTAL_SCROLL_FRAMES} Dual-Tier WebP frames from '{SOURCE_VIDEO}': "
        f"Low-Res={low_bytes / (1024 * 1024):.2f} MB, HD={hd_bytes / (1024 * 1024):.2f} MB"
    )


if __name__ == "__main__":
    main()
