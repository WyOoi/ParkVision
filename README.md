# ParkVision

**ParkVision** is a web-based parking occupancy monitoring prototype for the **BERR4723 Digital Image Processing** course at **Universiti Teknikal Malaysia Melaka (UTeM)**.

> **Prototype Status:** The React + TypeScript frontend currently runs in simulated frontend mode (deterministic bay classification and HTML5 canvas stage previews) and is structured to connect to the Python **Flask + OpenCV** pipeline in `backend/`.

## Core DIP Features

- **Parking Monitor** (`frontend/src/pages/ParkingMonitor.tsx`)
  - Upload fixed-viewpoint parking-area images (`JPG`, `JPEG`, `PNG`) with validation, or load the built-in sample scene.
  - Annotated bay overlays (`P01`–`P12`) highlighting **occupied** bays in muted red (`#D9534F`) and **available** bays in green (`#2E8B57`).
  - Interactive bay inspector displaying simulated foreground ratio, edge density, and ROI coordinates.
- **Image Processing Pipeline** (`frontend/src/pages/ImageProcessing.tsx`)
  - Interactive 10-stage DIP sequence with side-by-side comparison against the original image:
    1. Original Image
    2. Grayscale Conversion
    3. Gaussian Smoothing
    4. CLAHE Contrast Enhancement
    5. Canny Edge Detection
    6. Parking Region of Interest (ROI)
    7. Thresholding
    8. Morphological Operations
    9. Feature Extraction
    10. Occupancy Classification
- **Evaluation & Reports** (`frontend/src/pages/Reports.tsx`)
  - Occupied vs. available distribution chart.
  - Placeholder evaluation metrics (`Accuracy`, `Precision`, `Recall`, `F1-Score`) marked as **Pending Evaluation** until tested against labelled ground-truth images.
  - Searchable test-run log and **Export Report (CSV)** download.
- **Settings** (`frontend/src/pages/Settings.tsx`)
  - Fixed-viewpoint camera ID, parking bay count, ROI coordinate format schema, upload limits, and Flask/OpenCV endpoint URL.

## Project Structure

```text
ParkVision/
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── requirements.txt
│   ├── image_processing/
│   │   ├── __init__.py
│   │   ├── preprocessing.py        # Member 1
│   │   ├── image_utils.py          # Member 1
│   │   ├── edge_detection.py       # Member 2
│   │   ├── parking_roi.py          # Member 2
│   │   ├── segmentation.py         # Member 3
│   │   ├── morphology.py           # Member 3
│   │   ├── feature_extraction.py   # Member 4
│   │   ├── occupancy_classifier.py # Member 4
│   │   ├── evaluation.py           # Member 4
│   │   └── pipeline.py             # Integration
│   ├── uploads/
│   ├── processed/
│   ├── dataset/
│   │   ├── original/
│   │   └── labelled/
│   └── tests/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   └── App.tsx
│   ├── package.json
│   └── index.html
├── README.md
├── vercel.json
└── .gitignore
```

## Getting Started (Frontend)

```bash
cd frontend
npm install
npm run dev
```

For production build:
```bash
cd frontend
npm run build
```
