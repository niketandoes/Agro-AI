from ultralytics import YOLO
import cv2

# Load the trained model
model = YOLO('best_model.pt')

# Path to the image you want to test
# Replace this with the path to an actual image file
image_path = r'C:\T4T-ai model\Dataset\combined_crop_weed\test\images\ds5_1008ov22dbkr132432_153.jpeg' 

# Run inference
results = model(image_path)

# View results
for r in results:
    print("Boxes:", r.boxes) # print bounding box coordinates
    
    # This will display the image with bounding boxes drawn on it
    im_bgr = r.plot()
    cv2.imshow("Result", im_bgr)
    cv2.waitKey(0)
    cv2.destroyAllWindows()
