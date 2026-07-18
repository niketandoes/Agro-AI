import os
from pathlib import Path
from ultralytics import YOLO
import cv2

# Ensure we use local paths for config to prevent permission issues
SCRIPT_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = SCRIPT_DIR.parent.parent.parent
YOLO_CONFIG_DIR = SCRIPT_DIR.parent / "yolo_config"
YOLO_CONFIG_DIR.mkdir(parents=True, exist_ok=True)
os.environ.setdefault("YOLO_CONFIG_DIR", str(YOLO_CONFIG_DIR))

# Path to YOLO model
MODEL_PATH = PROJECT_ROOT / "Project_Export" / "best_model.pt"

print(f"Loading YOLO model from {MODEL_PATH}...")
try:
    model = YOLO(str(MODEL_PATH))
except Exception as e:
    print(f"Error loading YOLO model: {e}")
    model = None

def cv2_imwrite(path: Path, image) -> bool:
    encoded, buffer = cv2.imencode(path.suffix or ".jpg", image)
    if not encoded:
        return False
    try:
        buffer.tofile(str(path))
    except OSError:
        return False
    return path.exists() and path.stat().st_size > 0

def predict_weed(image_path, output_dir):
    if model is None:
        return {"success": False, "error": "YOLO model not loaded."}
        
    try:
        results = model(str(image_path), conf=0.25, verbose=False)
        if not results:
            return {"success": False, "error": "No results from YOLO model."}
            
        result = results[0]
        boxes = result.boxes
        names = result.names
        
        weed_count = 0
        crop_count = 0
        main_bbox = None
        highest_conf = -1
        
        for box in boxes:
            cls_id = int(box.cls[0])
            name = names.get(cls_id, str(cls_id)).lower()
            conf = float(box.conf[0])
            xyxy = [round(float(value), 2) for value in box.xyxy[0]]
            
            if name == "weed":
                weed_count += 1
                if conf > highest_conf:
                    highest_conf = conf
                    main_bbox = {
                        "x_min": xyxy[0],
                        "y_min": xyxy[1],
                        "x_max": xyxy[2],
                        "y_max": xyxy[3]
                    }
            elif name == "crop":
                crop_count += 1
                
        # Generate annotated image
        annotated = result.plot()
        if annotated is None:
            return {"success": False, "error": "Failed to generate annotated image."}
            
        # Ensure output dir exists
        out_dir = Path(output_dir)
        out_dir.mkdir(parents=True, exist_ok=True)
        
        # Save annotated image
        filename = f"annotated_{Path(image_path).name}"
        output_path = out_dir / filename
        
        # User requested to save to output-image folder as well
        fallback_output_path = PROJECT_ROOT / "output-image" / filename
        fallback_output_path.parent.mkdir(parents=True, exist_ok=True)
        cv2_imwrite(fallback_output_path, annotated)
        
        if not cv2_imwrite(output_path, annotated):
            return {"success": False, "error": "Failed to save annotated image."}
            
        return {
            "success": True,
            "disease": "weed",
            "confidence": round(highest_conf * 100, 2) if highest_conf > 0 else 0,
            "annotated_image_filename": filename,
            "detection": {
                "class_name": "weed",
                "class_id": 1,
                "bbox": main_bbox or {"x_min": 0, "y_min": 0, "x_max": 0, "y_max": 0},
                "frame": {"width": result.orig_shape[1], "height": result.orig_shape[0]},
                "detection_count": weed_count,
                "crop_count": crop_count,
                "intervention_status": "Manual intervention required" if weed_count > 0 else "No intervention required",
                "zone": "Uploaded image"
            }
        }
    except Exception as e:
        return {"success": False, "error": f"YOLO Inference error: {str(e)}"}
