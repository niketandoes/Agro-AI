import os
import uuid
from flask import Flask, request, jsonify
from flask_cors import CORS
from services.disease_prediction import predict_disease
from data.disease_database import DISEASE_DB

app = Flask(__name__)
CORS(app)  # Enable Cross-Origin Resource Sharing for React frontend

# Configuration
UPLOAD_FOLDER = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'uploads')
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # Limit uploads to 16MB

# Ensure upload directory exists
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/api/predict-disease', methods=['POST'])
def predict_disease_endpoint():
    # Check for mock class fallback first (for demo buttons)
    mock_class = request.form.get('mock_class')
    filepath = None
    
    try:
        if mock_class:
            predicted_class = mock_class
            confidence = 98.5 if "healthy" in mock_class.lower() else 96.8
        else:
            # 1. Error handling: No image file in request
            if 'image' not in request.files:
                return jsonify({
                    "success": False,
                    "error": "No image field in the form request."
                }), 400
                
            file = request.files['image']
            
            # 2. Error handling: Empty file selected
            if file.filename == '':
                return jsonify({
                    "success": False,
                    "error": "No selected image file."
                }), 400
                
            # 3. Error handling: Invalid file type
            if not allowed_file(file.filename):
                return jsonify({
                    "success": False,
                    "error": "Invalid file type. Supported extensions: PNG, JPG, JPEG."
                }), 400
                
            # Generate unique secure filename
            ext = file.filename.rsplit('.', 1)[1].lower()
            unique_filename = f"{uuid.uuid4()}.{ext}"
            filepath = os.path.join(app.config['UPLOAD_FOLDER'], unique_filename)
            
            # Save image temporarily
            file.save(filepath)
            
            # 4. Error handling: Model / Inference failure
            pred_result = predict_disease(filepath)
            if not pred_result.get("success"):
                return jsonify({
                    "success": False,
                    "error": f"Inference engine failure: {pred_result.get('error')}"
                }), 500
                
            predicted_class = pred_result["disease"]
            confidence = pred_result["confidence"]
            
        # 5. Fetch disease information from knowledge database
        db_info = DISEASE_DB.get(predicted_class)
        if not db_info:
            return jsonify({
                "success": False,
                "error": f"Database match error: Class '{predicted_class}' not found in disease registry."
            }), 500
            
        # 6. Format the unified response structure
        response_data = {
            "success": True,
            "prediction": {
                "disease_class": predicted_class,          # Original raw class name
                "disease": db_info["name"],                 # Formatted human-readable name
                "confidence": confidence
            },
            "report": {
                "name": db_info["name"],
                "crop": db_info["crop"],
                "severity": db_info["severity"],
                "confidence_text": db_info["confidence_text"],
                "description": db_info["description"],
                "symptoms": db_info["symptoms"],
                "causes": db_info["causes"],
                "recommended_actions": db_info["recommended_actions"],
                "treatment_steps": db_info["treatment_steps"],
                "prevention_steps": db_info["prevention_steps"],
                "yield_loss": db_info["estimated_yield_loss"],
                "spread_risk": db_info["spread_risk"],
                "disease_stage": db_info["disease_stage"],
                "recovery_timeline": db_info["recovery_timeline"],
                "products": db_info["recommended_products"],
                "similar_cases": db_info["similar_cases"]
            }
        }
        return jsonify(response_data)
        
    except Exception as e:
        return jsonify({
            "success": False,
            "error": f"Server failure: {str(e)}"
        }), 500
        
    finally:
        # Perform cleanup - delete temporary uploaded file
        if filepath and os.path.exists(filepath):
            try:
                os.remove(filepath)
            except Exception as cleanup_err:
                app.logger.warning(f"Failed to delete temp file {filepath}: {cleanup_err}")

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5000, debug=True)
