from __future__ import annotations

import argparse
import os
import shutil
from pathlib import Path


SCRIPT_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = SCRIPT_DIR.parent
LEAF_DISEASE_ROOT = PROJECT_ROOT.parent

DEFAULT_MODEL_PATH = SCRIPT_DIR / "best_model.pt"
DEFAULT_OUTPUT_DIR = PROJECT_ROOT / "output-image"
DEFAULT_OUTPUT_PATH = DEFAULT_OUTPUT_DIR / "weed_detection_output.jpg"
DEFAULT_FRONTEND_IMAGE = PROJECT_ROOT / "Frontend" / "frontend" / "public" / "weed-detection-demo.jpg"

DEFAULT_SOURCE_CANDIDATES = [
    Path(r"C:\T4T-ai model\Dataset\combined_crop_weed\test\images\ds5_1008ov22dbkr132432_153.jpeg"),
    LEAF_DISEASE_ROOT
    / "dataset"
    / "MH-Weed16"
    / "Crop with Weeds"
    / "Canon Camera_Clicks"
    / "Canon Camera_Clicks"
    / "IMG_0134.JPG",
]


def configure_local_runtime() -> None:
    """Keep third-party caches inside writable project folders."""
    yolo_parent = SCRIPT_DIR / ".ultralytics-config"
    mpl_parent = SCRIPT_DIR / ".matplotlib-cache"
    yolo_parent.mkdir(parents=True, exist_ok=True)
    mpl_parent.mkdir(parents=True, exist_ok=True)
    os.environ.setdefault("YOLO_CONFIG_DIR", str(yolo_parent))
    os.environ.setdefault("MPLCONFIGDIR", str(mpl_parent))


def default_source_path() -> Path:
    for candidate in DEFAULT_SOURCE_CANDIDATES:
        if candidate.exists():
            return candidate
    checked = "\n".join(f"- {path}" for path in DEFAULT_SOURCE_CANDIDATES)
    raise FileNotFoundError(
        "No default weed demo source image was found. Pass --source with an existing image.\n"
        f"Checked:\n{checked}"
    )


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Run the crop/weed YOLO model and save the annotated output image.")
    parser.add_argument("--source", type=Path, default=None, help="Input image path. Defaults to the farm weed sample.")
    parser.add_argument("--model", type=Path, default=DEFAULT_MODEL_PATH, help="YOLO .pt model path.")
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT_PATH, help="Annotated image output path.")
    parser.add_argument(
        "--frontend-output",
        type=Path,
        default=DEFAULT_FRONTEND_IMAGE,
        help="Optional copy used by the frontend disease-detection demo.",
    )
    parser.add_argument("--conf", type=float, default=0.25, help="Confidence threshold for displayed boxes.")
    parser.add_argument("--show", action="store_true", help="Display the result window after saving.")
    return parser.parse_args()


def save_annotated_image(image, output_path: Path) -> Path:
    output_path.parent.mkdir(parents=True, exist_ok=True)
    saved = cv2_imwrite(output_path, image)
    if saved:
        return output_path

    fallback_path = PROJECT_ROOT / "output-image" / output_path.name
    fallback_path.parent.mkdir(parents=True, exist_ok=True)
    saved = cv2_imwrite(fallback_path, image)
    if saved:
        print(f"Could not save to requested output path, used fallback: {fallback_path}")
        return fallback_path

    raise RuntimeError(f"OpenCV failed to save annotated image: {output_path}")


def cv2_imwrite(path: Path, image) -> bool:
    import cv2

    encoded, buffer = cv2.imencode(path.suffix or ".jpg", image)
    if not encoded:
        return False
    try:
        buffer.tofile(str(path))
    except OSError:
        return False
    return path.exists() and path.stat().st_size > 0


def main() -> None:
    configure_local_runtime()

    from ultralytics import YOLO
    import cv2

    args = parse_args()
    source_path = args.source if args.source else default_source_path()

    if not source_path.exists():
        raise FileNotFoundError(f"Source image not found: {source_path}")
    if not args.model.exists():
        raise FileNotFoundError(f"Model file not found: {args.model}")

    if args.frontend_output:
        args.frontend_output.parent.mkdir(parents=True, exist_ok=True)

    model = YOLO(str(args.model))
    results = model(str(source_path), conf=args.conf, verbose=False)

    if not results:
        raise RuntimeError("Model returned no result object.")

    result = results[0]
    annotated = result.plot()

    if annotated is None:
        raise RuntimeError("Model did not return an annotated image.")

    saved_output = save_annotated_image(annotated, args.output)

    if args.frontend_output:
        shutil.copyfile(saved_output, args.frontend_output)

    boxes = result.boxes
    names = result.names
    print(f"Source: {source_path}")
    print(f"Saved annotated image: {saved_output}")
    if args.frontend_output:
        print(f"Updated frontend demo image: {args.frontend_output}")
    print(f"Detections: {len(boxes)}")

    for index, box in enumerate(boxes, start=1):
        cls_id = int(box.cls[0])
        conf = float(box.conf[0])
        xyxy = [round(float(value), 2) for value in box.xyxy[0]]
        print(f"{index}. {names.get(cls_id, cls_id)} {conf:.2f} bbox={xyxy}")

    if args.show:
        cv2.imshow("Result", annotated)
        cv2.waitKey(0)
        cv2.destroyAllWindows()


if __name__ == "__main__":
    main()
