# ==========================================
# Tomato Disease Detection + CSV Save Script
# ==========================================

from ultralytics import YOLO
import cv2
import pandas as pd
from datetime import datetime
import os

# 1️⃣ Load your YOLO model
model_path = r"C:\Desktop\tomato_disease_detection\best.pt"
model = YOLO(model_path)

# 2️⃣ Image path (change this for your test image)
image_path = r"C:\Desktop\tomato_disease_detection\tomato-leaves-early-blight-cropped.jpg"

# 3️⃣ Load the image
image = cv2.imread(image_path)
if image is None:
    raise FileNotFoundError(f"Image not found at: {image_path}")

# 4️⃣ Run detection
results = model(image)

# 5️⃣ Prepare CSV data storage
data = []
sno = 1
now = datetime.now()
current_time = now.strftime("%H:%M:%S")
current_date = now.strftime("%Y-%m-%d")

# 6️⃣ Draw green bounding boxes and collect CSV data
for result in results:
    for box in result.boxes:
        # Coordinates
        x1, y1, x2, y2 = box.xyxy[0].numpy().astype(int)

        # Class + confidence
        cls = int(box.cls[0])
        conf = float(box.conf[0])
        disease_name = model.names[cls]

        # Text for display
        text = f"{disease_name} ({conf*100:.1f}%)"

        # Draw green bounding box + label
        cv2.rectangle(image, (x1, y1), (x2, y2), (0, 255, 0), 2)
        (tw, th), _ = cv2.getTextSize(text, cv2.FONT_HERSHEY_SIMPLEX, 0.6, 2)
        cv2.rectangle(image, (x1, y1 - th - 10), (x1 + tw, y1), (0, 255, 0), -1)
        cv2.putText(image, text, (x1, y1 - 5), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 0, 0), 2)

        # Append row to data
        data.append([sno, current_time, current_date, image_path, disease_name])
        sno += 1

# 7️⃣ Show result image
cv2.imshow("Tomato Disease Detection", image)
cv2.waitKey(0)
cv2.destroyAllWindows()

# 8️⃣ Save output image
output_dir = r"C:\Desktop\tomato_disease_detection"
os.makedirs(output_dir, exist_ok=True)
output_image_path = os.path.join(output_dir, "detected_output.jpg")
cv2.imwrite(output_image_path, image)

# 9️⃣ Save detections to CSV
csv_path = os.path.join(output_dir, "detection_results.csv")

# If CSV already exists, append data without overwriting header
if os.path.exists(csv_path):
    existing_df = pd.read_csv(csv_path)
    new_df = pd.DataFrame(data, columns=["SNO", "Time", "Date", "Image Path", "Disease Name"])
    combined_df = pd.concat([existing_df, new_df], ignore_index=True)
    combined_df.to_csv(csv_path, index=False)
else:
    df = pd.DataFrame(data, columns=["SNO", "Time", "Date", "Image Path", "Disease Name"])
    df.to_csv(csv_path, index=False)

print(f"✅ Detection complete!")
print(f"🖼️ Image saved at: {output_image_path}")
print(f"📁 CSV saved/updated at: {csv_path}")
