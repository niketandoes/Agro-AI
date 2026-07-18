# Agro-AI: Comprehensive AI Model Reference

This document summarizes all knowledge regarding the AI models developed and integrated for the Agro-AI project. The project currently utilizes **two distinct AI architectures**: 
1. **A TensorFlow/Keras model** actively running in the web application's backend.
2. **A YOLOv8 PyTorch pipeline** designed specifically for edge deployment (e.g., an agricultural rover).

---

## 1. The Web Application Model (Active Backend Integration)

This model serves the main web interface (React frontend) via a Flask API backend. It handles user-uploaded images of plant leaves to diagnose diseases and provide actionable agricultural advice.

### Architecture & Specs
* **Framework:** TensorFlow / Keras (`best_plant_disease_model.keras`)
* **Task:** Image Classification (Whole image prediction)
* **Input Preprocessing:** 
  * Images are converted to RGB.
  * Resized to **224x224 pixels** using Bilinear interpolation.
  * Converted to float32 numpy arrays with a batch dimension added `(1, 224, 224, 3)`.

### Supported Classes
The model is trained to recognize **15 specific classes** across 3 types of crops (Pepper, Potato, Tomato), mapping predictions to the following conditions via `idx_to_class.json`:
* **Pepper:** Bacterial Spot, Healthy
* **Potato:** Early Blight, Late Blight, Healthy
* **Tomato:** Bacterial Spot, Early Blight, Late Blight, Leaf Mold, Septoria Leaf Spot, Spider Mites, Target Spot, Yellow Leaf Curl Virus, Mosaic Virus, Healthy

### API & Data Integration
* **Endpoint:** `/api/predict-disease`
* **Workflow:** 
  1. The Flask API receives the image and temporarily saves it.
  2. The inference engine (`disease_prediction.py`) runs the TensorFlow model and extracts the top prediction and confidence score.
  3. The raw prediction (e.g., `Tomato___Early_blight`) is cross-referenced with a robust knowledge base (`DISEASE_DB`).
  4. The frontend receives a rich JSON payload containing not just the disease name and confidence, but also comprehensive details like symptoms, recommended actions, yield loss estimates, and prevention steps.

---

## 2. The Edge AI Training Pipeline (YOLOv8 / Rover Deployment)

Located in the `leaf-disease-` directory, this is a dedicated, advanced training pipeline optimized for deployment on agricultural rovers (e.g., Raspberry Pi 5) with constrained hardware capabilities.

### Capabilities & Supported Tasks
Built on top of **Ultralytics YOLOv8**, this pipeline supports two tasks depending on the dataset provided:
1. **Object Detection (`yolov8n.pt`):** Draws bounding boxes around specific disease spots (requires `.txt` annotations).
2. **Image Classification (`yolov8n-cls.pt`):** Whole-image classification (e.g., Cassava Leaf Disease datasets).

### Training Pipeline Details
* **Data Preparation:** Automatically validates datasets, generating `dataset.yaml` or `metadata.yaml`, and splits the data into Train (70%), Val (20%), and Test (10%).
* **Augmentations:** Uses heavy augmentations designed to simulate rover camera footage in real-world agricultural environments.
* **Training Settings:** 
  * Default batch size of 16 (adjustable based on GPU VRAM).
  * Early stopping with a patience of 50 epochs (converges typically in 40-80 epochs).
  * Recommended image size: `224` for classification, `640` for detection.

### Edge Deployment (ONNX / Raspberry Pi 5)
* **Optimization:** To bypass the heavy requirements of full PyTorch (~1.5GB+), the pipeline automatically exports the best weights to **ONNX format** (`best.onnx`).
* **Inference Speeds:** 
  * GPU: ~1-4 ms per image.
  * Raspberry Pi 5 (CPU): 
    * YOLOv8-cls (224x224): **~40–70 ms**
    * YOLOv8 (640x640 detection): **~200–350 ms**
* **Inference Backend:** Utilizes `onnxruntime` on the edge device for lightning-fast, lightweight inference.

---

## Summary of Use Cases

* **If building for the Web App:** Rely on the `services/disease_prediction.py` utilizing the TensorFlow model. It's fully integrated with the disease reporting database and requires a server environment to run the Flask API.
* **If building for the Rover / Edge Device:** Rely on the YOLOv8 pipeline in the `leaf-disease-` folder. Use the `.onnx` exported models for lightweight, real-time performance on a Raspberry Pi using a camera feed.
