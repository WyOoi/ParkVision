# ParkVision

**ParkVision** is a web-based parking occupancy monitoring application built for the **BERR4723 Digital Image Processing** course at **Universiti Teknikal Malaysia Melaka (UTeM)**.

> **Prototype Status:** The React + TypeScript frontend is implemented with simulated occupancy detection and HTML5 canvas stage previews. The `backend/` directory provides the modular Flask + OpenCV skeleton for team members to implement.

## Modes

- **Guest Mode (Default Landing View)**
  - Opens directly without logging in.
  - Lists campus parking areas (`Parking A` – `Parking G` across UTeM faculties).
  - Clicking a parking area opens a side panel showing available/occupied bay counts, occupancy percentage, annotated bay map, and bay-by-bay status.
  - Automatically updates when an administrator processes a new parking image in Admin Mode.
- **Admin Mode**
  - **Overview:** Occupancy KPIs, latest analysed parking image, Chart.js distribution, and activity log.
  - **Parking Monitor:** Upload `JPG`/`JPEG`/`PNG` images, run simulated occupancy detection, inspect bay ROIs (`P01`–`P12`), and sync results to Guest Mode.
  - **Image Processing:** 10-stage DIP pipeline walkthrough with side-by-side canvas approximations.
  - **Analysis & Reports:** Occupancy charts, pending evaluation metric placeholders, historical log, and CSV export.
  - **Settings:** Faculty parking zone configuration, ROI schema, upload limits, and Flask/OpenCV endpoint settings.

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

> **Note for Vercel Deployment:** Set **Root Directory** to `frontend` and **Framework Preset** to `Vite`.
