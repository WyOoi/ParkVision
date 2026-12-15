# ParkVision

**ParkVision** is a web-based parking occupancy monitoring application built as a frontend prototype for the **BERR4723 Digital Image Processing** course at **Universiti Teknikal Malaysia Melaka (UTeM)**.

> **Prototype Status:** This repository contains the React + TypeScript frontend interface. Occupancy classifications and intermediate pipeline previews currently run in **simulated frontend mode** (deterministic bay simulation and HTML5 canvas approximations) and are structured to connect to a Python **Flask + OpenCV** backend later.

## Features

- **Overview Dashboard** (`src/pages/Overview.tsx`)
  - Total, occupied, and available parking space counts with occupancy percentage.
  - Latest analysed parking lot preview with bay overlays and Chart.js occupancy distribution.
  - Recent image-processing activity log (clearly labelled as demonstration/simulated data).
- **Parking Monitor** (`src/pages/ParkingMonitor.tsx`)
  - Upload parking-area images (`JPG`, `JPEG`, `PNG`) via file picker or drag-and-drop with size/format validation, or load a built-in sample parking lot scene.
  - Interactive bay overlays (`P01`–`P12`) highlighting **occupied** bays in muted red (`#D9534F`) and **available** bays in green (`#2E8B57`).
  - Clickable bay inspector showing simulated foreground ratio, edge density, and normalized ROI coordinates.
- **Image Processing Pipeline** (`src/pages/ImageProcessing.tsx`)
  - Interactive 10-stage Digital Image Processing walkthrough:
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
  - Side-by-side comparison of the input image against frontend canvas stage approximations, with planned OpenCV function references.
- **Analysis & Reports** (`src/pages/Reports.tsx`)
  - Hourly occupancy trend and occupied-vs-available Chart.js visualisations.
  - Placeholder evaluation metrics (`Accuracy`, `Precision`, `Recall`, `F1-Score`) marked as **Pending Evaluation** until tested against a labelled dataset.
  - Searchable historical analysis log and **Export Report (CSV)** download.
- **Settings & Faculty Zone Selector** (`src/pages/Settings.tsx`, `src/components/Header.tsx`)
  - Quick faculty parking zone switcher in the header (UTeM faculties: FTMK, FKE, FKEKK, FKM, FKP, FPTT, FTKM).
  - Configurable parking space count, bay label prefix, ROI coordinate format schema, upload limits, and Flask/OpenCV endpoint URL.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Charts:** Chart.js + `react-chartjs-2`

## Project Structure

```text
src/
├── components/
│   ├── Header.tsx
│   ├── OccupancyChart.tsx
│   ├── ParkingImageViewer.tsx
│   ├── ProcessingStep.tsx
│   ├── Sidebar.tsx
│   └── StatCard.tsx
├── data/
│   └── demoData.ts
├── layouts/
│   └── DashboardLayout.tsx
├── pages/
│   ├── ImageProcessing.tsx
│   ├── Overview.tsx
│   ├── ParkingMonitor.tsx
│   ├── Reports.tsx
│   └── Settings.tsx
├── services/
│   └── dipPipeline.ts
├── types/
│   └── index.ts
├── utils/
│   └── sampleLotImage.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check and build for production
npm run build
```

## Backend Integration (Planned)

The image-processing service layer in `src/services/dipPipeline.ts` includes `submitToOpenCvBackend(file, backendUrl)`, which sends uploaded images as `multipart/form-data` (`image` field) to a Flask endpoint (default `http://127.0.0.1:5000/api/process`) returning an `AnalysisResult` JSON payload.
