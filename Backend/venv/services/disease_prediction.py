import os
import json
import numpy as np
import tensorflow as tf
from PIL import Image

# Setup paths relative to the file location
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, 'model', 'best_plant_disease_model.keras')
IDX_TO_CLASS_PATH = os.path.join(BASE_DIR, 'model', 'idx_to_class.json')

print(f"Initializing prediction service. Loading model from {MODEL_PATH}...")

try:
    model = tf.keras.models.load_model(MODEL_PATH)
    print("TensorFlow model loaded successfully.")
except Exception as e:
    print(f"Error loading model: {e}")
    model = None

try:
    with open(IDX_TO_CLASS_PATH, 'r') as f:
        idx_to_class = json.load(f)
    print("Class index map loaded successfully.")
except Exception as e:
    print(f"Error loading index map: {e}")
    idx_to_class = {}

def predict_disease(image_path):
    """
    Loads an image, preprocesses it to 224x224, runs inference via TensorFlow, 
    and returns the predicted class name and confidence score.
    """
    if model is None:
        return {
            "success": False,
            "error": "TensorFlow model is not loaded."
        }
    if not idx_to_class:
        return {
            "success": False,
            "error": "Class index map is not loaded."
        }
        
    try:
        # Load image and convert to RGB (ensuring 3 channels)
        img = Image.open(image_path).convert('RGB')
        
        # Resize to 224x224 using Bilinear interpolation
        img = img.resize((224, 224), Image.Resampling.BILINEAR)
        
        # Convert to numpy array of float32
        img_array = np.array(img, dtype=np.float32)
        
        # Expand dimensions to create batch of 1: (1, 224, 224, 3)
        img_array = np.expand_dims(img_array, axis=0)
        
        # Run model prediction
        predictions = model.predict(img_array)
        
        # Find index with highest probability
        predicted_idx = int(np.argmax(predictions[0]))
        confidence = float(predictions[0][predicted_idx]) * 100
        
        # Retrieve class name from index mapping (keys in JSON are strings)
        predicted_class_name = idx_to_class.get(str(predicted_idx))
        
        if not predicted_class_name:
            return {
                "success": False,
                "error": f"Class index '{predicted_idx}' not mapped in idx_to_class.json."
            }
            
        return {
            "success": True,
            "disease": predicted_class_name,
            "confidence": round(confidence, 2)
        }
    except Exception as e:
        return {
            "success": False,
            "error": f"Inference error: {str(e)}"
        }
