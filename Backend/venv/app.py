import os
import uuid
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from services.disease_prediction import predict_disease
from services.weed_prediction import predict_weed
from data.disease_database import DISEASE_DB

app = Flask(__name__)
CORS(app)  # Enable Cross-Origin Resource Sharing for React frontend

# Configuration
UPLOAD_FOLDER = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'uploads')
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # Limit uploads to 16MB

@app.route('/api/uploads/<path:filename>')
def serve_uploads(filename):
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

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
            # The weed demo is a saved inference from Project_Export/best_model.pt.
            # Other demo values remain illustrative.
            confidence = 85.09 if mock_class == "weed" else 96.8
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
            
            analysis_type = request.form.get('analysis_type', 'disease')
            
            if analysis_type == 'weed':
                pred_result = predict_weed(filepath, app.config['UPLOAD_FOLDER'])
            else:
                pred_result = predict_disease(filepath)
                
            # 4. Error handling: Model / Inference failure
            if not pred_result.get("success"):
                return jsonify({
                    "success": False,
                    "error": f"Inference engine failure: {pred_result.get('error')}"
                }), 500
                
            predicted_class = pred_result["disease"]
            confidence = pred_result["confidence"]
            annotated_image_filename = pred_result.get("annotated_image_filename")
            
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
            "detection": db_info.get("detection"),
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
        
        # Override detection if pred_result contains dynamically generated detection (e.g. from YOLO)
        if filepath and analysis_type == 'weed' and 'detection' in pred_result:
            response_data['detection'] = pred_result['detection']
            
        # Add annotated image url if present
        if filepath and analysis_type == 'weed' and annotated_image_filename:
            response_data['annotated_image_url'] = f"http://127.0.0.1:5000/api/uploads/{annotated_image_filename}"
            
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
