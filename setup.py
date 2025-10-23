#!/usr/bin/env python3
"""
Setup script for Tomato Disease Detection System
This script helps set up the database with initial fertilizer data
"""

import json
import os
from pymongo import MongoClient
from datetime import datetime

# MongoDB connection
MONGO_URI = "mongodb://127.0.0.1:27017/tomato_disease_db?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.5.8"

# Initial fertilizer data
FERTILIZER_DATA = [
    {
        "_id": "neem_cake",
        "name": "Neem Cake",
        "type": "organic",
        "composition": {"N": 2.5, "P": 0.5, "K": 0.5},
        "benefits": ["Natural pest control", "Soil improvement", "Slow-release nutrients"],
        "application": {
            "method": "Mix with soil or apply around plant base",
            "dosage_g_per_plant": {"seedling": 50, "vegetative": 100, "flowering": 150},
            "frequency_days": 30
        },
        "warnings": ["May have strong odor", "Avoid over-application"]
    },
    {
        "_id": "compost",
        "name": "Compost",
        "type": "organic",
        "composition": {"N": 1.5, "P": 1.0, "K": 1.5},
        "benefits": ["Improves soil structure", "Provides micronutrients", "Retains moisture"],
        "application": {
            "method": "Mix with soil or top-dress around plants",
            "dosage_g_per_plant": {"seedling": 200, "vegetative": 400, "flowering": 600},
            "frequency_days": 45
        },
        "warnings": ["Ensure compost is well-rotted to avoid burning roots"]
    },
    {
        "_id": "npk_10_10_10",
        "name": "NPK 10-10-10",
        "type": "inorganic",
        "composition": {"N": 10, "P": 10, "K": 10},
        "benefits": ["Balanced nutrients", "Quick absorption", "Precise application"],
        "application": {
            "method": "Dissolve in water and apply to soil",
            "dosage_g_per_plant": {"seedling": 5, "vegetative": 10, "flowering": 15},
            "frequency_days": 14
        },
        "warnings": ["Don't over-apply", "Can burn roots if misused"]
    },
    {
        "_id": "bone_meal",
        "name": "Bone Meal",
        "type": "organic",
        "composition": {"N": 3, "P": 15, "K": 0},
        "benefits": ["High phosphorus for root development", "Slow-release"],
        "application": {
            "method": "Mix with soil at planting or side-dress",
            "dosage_g_per_plant": {"seedling": 20, "vegetative": 40, "flowering": 60},
            "frequency_days": 60
        },
        "warnings": ["May attract animals", "Use sparingly"]
    },
    {
        "_id": "fish_emulsion",
        "name": "Fish Emulsion",
        "type": "organic",
        "composition": {"N": 5, "P": 2, "K": 2},
        "benefits": ["Quick nitrogen boost", "Micronutrients", "Soil microbes"],
        "application": {
            "method": "Dilute in water and apply to soil",
            "dosage_g_per_plant": {"seedling": 10, "vegetative": 20, "flowering": 30},
            "frequency_days": 21
        },
        "warnings": ["Strong smell", "Dilute properly to avoid burning"]
    }
]

def setup_database():
    """Set up the MongoDB database with initial data"""
    try:
        # Connect to MongoDB
        client = MongoClient(MONGO_URI)
        db = client.tomato_disease_db
        
        # Create collections
        fertilizers_collection = db.fertilizers
        history_collection = db.detection_history
        
        # Clear existing data
        fertilizers_collection.delete_many({})
        print("✅ Cleared existing fertilizer data")
        
        # Insert fertilizer data
        result = fertilizers_collection.insert_many(FERTILIZER_DATA)
        print(f"✅ Inserted {len(result.inserted_ids)} fertilizer records")
        
        # Create indexes
        fertilizers_collection.create_index("name")
        fertilizers_collection.create_index("type")
        history_collection.create_index("timestamp")
        history_collection.create_index("disease")
        print("✅ Created database indexes")
        
        # Verify setup
        fertilizer_count = fertilizers_collection.count_documents({})
        print(f"✅ Database setup complete! {fertilizer_count} fertilizers available")
        
        return True
        
    except Exception as e:
        print(f"❌ Database setup failed: {e}")
        return False
    finally:
        client.close()

def check_requirements():
    """Check if all required files exist"""
    required_files = [
        "best.pt",
        "detect_disease.py",
        "backend/app.js",
        "backend/geminiService.js"
    ]
    
    missing_files = []
    for file_path in required_files:
        if not os.path.exists(file_path):
            missing_files.append(file_path)
    
    if missing_files:
        print("❌ Missing required files:")
        for file_path in missing_files:
            print(f"   - {file_path}")
        return False
    
    print("✅ All required files found")
    return True

def main():
    """Main setup function"""
    print("🌱 Tomato Disease Detection System Setup")
    print("=" * 50)
    
    # Check requirements
    if not check_requirements():
        print("\n❌ Setup failed due to missing files")
        return False
    
    # Setup database
    print("\n📊 Setting up database...")
    if not setup_database():
        print("\n❌ Database setup failed")
        return False
    
    print("\n✅ Setup completed successfully!")
    print("\nNext steps:")
    print("1. Copy backend/env.example to backend/.env")
    print("2. Add your Gemini API key to backend/.env")
    print("3. Install Python dependencies: pip install ultralytics opencv-python pandas")
    print("4. Install Node.js dependencies: cd backend && npm install")
    print("5. Install frontend dependencies: cd frontend && npm install")
    print("6. Start the backend: cd backend && npm start")
    print("7. Start the frontend: cd frontend && npm start")
    
    return True

if __name__ == "__main__":
    main()
