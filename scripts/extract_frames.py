import os
import glob
import cv2
import numpy as np

VIDEO_1 = "Truck_moving_in_arrow_direction_275d3de9_t0-6.2_1080p.mp4"
VIDEO_2 = "Camera_panning_revealing_logo_9f0c5a49_t0-2.8_1080p.mp4"
OUTPUT_VIDEO = "public/video/combined_hero_scroll.mp4"
OUTPUT_HD_DIR = "public/video-frames"
OUTPUT_LOW_DIR = "public/video-frames-low"

HD_W, HD_H = 1280, 720
LOW_W, LOW_H = 480, 270
TOTAL_SCROLL_FRAMES = 180
PART1_FRAMES = 102      # Frames 1..102: Video 1 (~6.2s truck moving)
TRANS_FRAMES = 18       # Frames 103..120: Smooth optical zoom-in transition into Video 2
PART2_FRAMES = 60       # Frames 121..180: Video 2 (~2.8s camera panning across real plant)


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


def zoom_crop(frame, scale, anchor_x=0.5, anchor_y=0.5):
    if scale <= 1.0001:
        return frame
    h, w = frame.shape[:2]
    cx = w * anchor_x
    cy = h * anchor_y
    matrix = np.array([
        [scale, 0.0, cx - scale * cx],
        [0.0, scale, cy - scale * cy]
    ], dtype=np.float32)
    return cv2.warpAffine(
        frame,
        matrix,
        (w, h),
        flags=cv2.INTER_LINEAR,
        borderMode=cv2.BORDER_REPLICATE
    )


def radial_zoom_blur(frame, strength=0.04, anchor_x=0.5, anchor_y=0.5, samples=5):
    if strength <= 0.001:
        return frame
    acc = np.zeros_like(frame, dtype=np.float32)
    for i in range(samples):
        s = 1.0 + strength * (i / max(1, samples - 1))
        acc += zoom_crop(frame, s, anchor_x, anchor_y).astype(np.float32)
    return np.clip(acc / samples, 0, 255).astype(np.uint8)


def sample_frame(frames, norm_pos):
    n = len(frames)
    pos = np.clip(norm_pos, 0.0, 1.0) * (n - 1)
    idx0 = int(np.floor(pos))
    idx1 = min(idx0 + 1, n - 1)
    frac = pos - idx0
    if frac < 1e-4 or idx0 == idx1:
        return frames[idx0]
    return cv2.addWeighted(frames[idx0], 1.0 - frac, frames[idx1], frac, 0.0)


def smoothstep(t):
    return t * t * (3.0 - 2.0 * t)


def main():
    v1_frames = read_all_frames_resized(VIDEO_1, HD_W, HD_H)
    v2_frames = read_all_frames_resized(VIDEO_2, HD_W, HD_H)

    if not v1_frames or not v2_frames:
        raise RuntimeError("One or both source videos returned 0 frames.")

    os.makedirs(OUTPUT_HD_DIR, exist_ok=True)
    os.makedirs(OUTPUT_LOW_DIR, exist_ok=True)
    os.makedirs(os.path.dirname(OUTPUT_VIDEO), exist_ok=True)

    # Clean old JPG/WebP frames in both directories
    for folder in (OUTPUT_HD_DIR, OUTPUT_LOW_DIR):
        for old_file in glob.glob(os.path.join(folder, "frame_*.*")):
            os.remove(old_file)

    output_frames = []

    # 1. Part 1: Video 1 (0% -> 88% of Video 1)
    v1_split = 0.88
    for i in range(PART1_FRAMES):
        t = i / max(1, PART1_FRAMES - 1)
        frame = sample_frame(v1_frames, t * v1_split)
        output_frames.append(frame)

    # 2. Transition 1->2: Smooth optical camera zoom-in through plant into Video 2 (0% -> 12% of Video 2)
    v2_start = 0.12
    anchor_x, anchor_y = 0.46, 0.48
    for i in range(TRANS_FRAMES):
        t = (i + 1) / (TRANS_FRAMES + 1)
        ease = smoothstep(t)
        scale_out = 1.0 + 0.65 * (t ** 1.6)
        scale_in = 1.0 + 0.06 * ease
        blur_amt = 0.045 * np.sin(np.pi * t)

        f1 = sample_frame(v1_frames, v1_split + t * (1.0 - v1_split))
        f2 = sample_frame(v2_frames, t * v2_start)

        f1_zoomed = radial_zoom_blur(zoom_crop(f1, scale_out, anchor_x, anchor_y), blur_amt, anchor_x, anchor_y)
        f2_zoomed = radial_zoom_blur(zoom_crop(f2, scale_in, 0.5, 0.48), blur_amt * 0.6, 0.5, 0.48)

        blended = cv2.addWeighted(f1_zoomed, 1.0 - ease, f2_zoomed, ease, 0.0)
        output_frames.append(blended)

    # 3. Part 2: Video 2 (12% -> 100% smooth camera pan across real MC MICRO CONCRETE plant)
    for i in range(PART2_FRAMES):
        t = i / max(1, PART2_FRAMES - 1)
        norm_pos = v2_start + t * (1.0 - v2_start)
        decay = max(0.0, 1.0 - (i / 14.0))
        scale = 1.0 + 0.06 * smoothstep(decay)
        frame = sample_frame(v2_frames, norm_pos)
        if scale > 1.001:
            frame = zoom_crop(frame, scale, 0.5, 0.48)
        output_frames.append(frame)

    assert len(output_frames) == TOTAL_SCROLL_FRAMES, f"Expected {TOTAL_SCROLL_FRAMES}, got {len(output_frames)}"

    fourcc = cv2.VideoWriter_fourcc(*"mp4v")
    writer = cv2.VideoWriter(OUTPUT_VIDEO, fourcc, 24.0, (HD_W, HD_H))

    hd_bytes = 0
    low_bytes = 0
    for idx, frm in enumerate(output_frames, start=1):
        # Tier 2: HD WebP (1280x720, quality 82)
        hd_path = os.path.join(OUTPUT_HD_DIR, f"frame_{idx:03d}.webp")
        cv2.imwrite(hd_path, frm, [int(cv2.IMWRITE_WEBP_QUALITY), 82])
        hd_bytes += os.path.getsize(hd_path)

        # Tier 1: Fast Low-Res Proxy WebP (480x270, quality 52)
        low_frm = cv2.resize(frm, (LOW_W, LOW_H), interpolation=cv2.INTER_AREA)
        low_path = os.path.join(OUTPUT_LOW_DIR, f"frame_{idx:03d}.webp")
        cv2.imwrite(low_path, low_frm, [int(cv2.IMWRITE_WEBP_QUALITY), 52])
        low_bytes += os.path.getsize(low_path)

        writer.write(frm)

    writer.release()
    print(
        f"Saved {len(output_frames)} Dual-Tier WebP frames: "
        f"Low-Res={low_bytes / (1024 * 1024):.2f} MB, HD={hd_bytes / (1024 * 1024):.2f} MB"
    )


if __name__ == "__main__":
    main()
