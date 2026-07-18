changes 
![alt text](image.png)

refer this image, there are additional tamato leaf demonstration move those to the upper section, it was moved there by codex, now there is no need of toggle mode, if I select Farm Weed then use my model to test, if I Select others then use 2nd model.
DO NOT DO AUTOMATED TEST 
for now save the output of model to the output-image folder 

These were the changes to the Implementation Plan 

# Dynamic Weed Detection Integration Plan

This plan outlines how we will upgrade the web app to run your custom YOLO model live on any uploaded field image, generate the bounding boxes dynamically, and populate the weed report with accurate live data.

## User Review Required

> [!IMPORTANT]
> **Mode Toggle:** Because your plant disease model (Keras) requires close-up leaf photos, and your weed detection model (YOLO) requires wide field photos, they serve different purposes. 
> I propose adding a simple **Analysis Mode Toggle** (Disease vs. Weeds) above the upload box. This way, the system knows exactly which AI model to run on the uploaded image. Does this approach sound good to you?

## Proposed Changes

### Backend

#### [NEW] `services/weed_prediction.py`
We will create a new service based on your `test_model.py` logic. It will:
- Accept an image file path.
- Run the YOLO model (`best_model.pt`) on the image.
- Count the number of `weed` and `crop` detections.
- Save the dynamically annotated image (with bounding boxes) into the server's `uploads` folder.
- Return the detection statistics and the new image filename.

#### [MODIFY] `app.py`
- Add support for an `analysis_type` parameter in the upload request.
- If `analysis_type == 'weed'`, it will call the new `weed_prediction.py` service instead of the Keras leaf disease model.
- It will dynamically construct the `detection` metadata (replacing the hardcoded 19 weeds) based on the live YOLO results.
- Add a new route `/api/uploads/<filename>` to serve the annotated images back to the frontend.

### Frontend

#### [MODIFY] `Frontend/frontend/src/pages/DiseaseDetection.jsx`
- **UI Toggle:** Add a sleek toggle button above the upload dropzone to switch between "Plant Disease Analysis" and "Farm Weed Detection".
- **API Request:** Send the selected mode to the backend when an image is uploaded.
- **Preview Update:** Once the backend responds with the `annotated_image_url`, the React component will immediately swap out your uploaded image preview with the newly generated image containing the YOLO bounding boxes.

## Verification Plan

### Automated Tests
- None required, we will verify end-to-end functionality via the UI.

### Manual Verification
1. I will boot up both the Flask backend and React frontend.
2. Set the mode to "Farm Weed Detection".
3. Upload a new field image.
4. Verify that the UI displays the annotated image (with bounding boxes) and that the stats (number of weeds detected) accurately reflect the YOLO output for that specific image.
