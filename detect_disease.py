# ==========================================
# Tomato Disease Detection API Script
# Modified to work with backend integration
# ==========================================

import sys
import json
import os
from ultralytics import YOLO
import cv2
import pandas as pd
from datetime import datetime

def detect_disease(image_path):
    """
    Detect disease in tomato leaf image using YOLO model
    
    Args:
        image_path (str): Path to the image file
        
    Returns:
        dict: Detection results with disease name, confidence, and recommendations
    """
    try:
        # Load the YOLO model
        model_path = os.path.join(os.path.dirname(__file__), "best.pt")
        if not os.path.exists(model_path):
            raise FileNotFoundError(f"Model file not found at: {model_path}")
        
        model = YOLO(model_path)
        
        # Load the image
        image = cv2.imread(image_path)
        if image is None:
            raise FileNotFoundError(f"Image not found at: {image_path}")
        
        # Run detection
        results = model(image)
        
        # Process results
        detections = []
        for result in results:
            for box in result.boxes:
                # Get coordinates
                x1, y1, x2, y2 = box.xyxy[0].numpy().astype(int)
                
                # Get class and confidence
                cls = int(box.cls[0])
                conf = float(box.conf[0])
                disease_name = model.names[cls]
                
                detections.append({
                    'disease': disease_name,
                    'confidence': conf,
                    'bbox': [int(x1), int(y1), int(x2), int(y2)]
                })
        
        # Return the highest confidence detection
        if detections:
            best_detection = max(detections, key=lambda x: x['confidence'])
            return {
                'success': True,
                'disease': best_detection['disease'],
                'confidence': best_detection['confidence'],
                'bbox': best_detection['bbox'],
                'all_detections': detections
            }
        else:
            return {
                'success': True,
                'disease': 'Healthy',
                'confidence': 0.5,
                'bbox': None,
                'all_detections': []
            }
            
    except Exception as e:
        return {
            'success': False,
            'error': str(e),
            'disease': 'Unknown',
            'confidence': 0.0
        }

def main():
    """Main function to run disease detection from command line"""
    if len(sys.argv) != 2:
        print(json.dumps({
            'success': False,
            'error': 'Usage: python detect_disease.py <image_path>'
        }))
        sys.exit(1)
    
    image_path = sys.argv[1]
    result = detect_disease(image_path)
    
    # Output JSON result
    print(json.dumps(result))

if __name__ == "__main__":
    main()
