import cv2
import os

video_path = "public/video/Starting_from_empty_land.mp4"
output_dir = "public/video-frames"

os.makedirs(output_dir, exist_ok=True)

cap = cv2.VideoCapture(video_path)
total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
fps = cap.get(cv2.CAP_PROP_FPS)
width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

print(f"Video Info: {width}x{height}, {fps} FPS, Total Frames: {total_frames}")

# Target ~90 frames for smooth scroll scrubbing
target_count = 90
step = max(1, total_frames // target_count)

saved_count = 0
frame_idx = 0

while cap.isOpened():
    ret, frame = cap.read()
    if not ret:
        break
    
    if frame_idx % step == 0:
        saved_count += 1
        # Resize frame to max width 1280 to optimize size & performance
        h, w = frame.shape[:2]
        new_w = 1280
        new_h = int(h * (1280 / w))
        resized = cv2.resize(frame, (new_w, new_h), interpolation=cv2.INTER_AREA)
        
        filename = os.path.join(output_dir, f"frame_{saved_count:03d}.jpg")
        cv2.imwrite(filename, resized, [int(cv2.IMWRITE_JPEG_QUALITY), 82])
        
    frame_idx += 1

cap.release()
print(f"Successfully extracted {saved_count} frames to {output_dir}")
