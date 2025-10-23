# Import YOLO from ultralytics
from ultralytics import YOLO

# Path to your YOLOv8 model file
model_path = r"C:\Desktop\tomato_disease_detection\best.pt"

# Load the trained YOLOv8 model
model = YOLO(model_path)

# Access class names (dictionary: {class_id: class_name})
class_names = model.names

# Print total number of classes
print("🔢 Total number of classes:", len(class_names))

# Print all class names
print("📋 Class names:")
for class_id, class_name in class_names.items():
    print(f"  {class_id}: {class_name}")
