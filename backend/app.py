"""ParkVision Flask backend entry point (stub for team implementation)."""
from flask import Flask, jsonify

app = Flask(__name__)


@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({"status": "ok", "mode": "stub"})


@app.route("/api/process", methods=["POST"])
def process_parking_image():
    # TODO (Member 1 + Integration):
    # 1. Validate uploaded JPG/JPEG/PNG file
    # 2. Save to uploads/
    # 3. Call image_processing.pipeline.run_pipeline(...)
    # 4. Return annotated image URL and bay occupancy JSON
    return jsonify({"error": "OpenCV pipeline not implemented yet"}), 501


if __name__ == "__main__":
    app.run(debug=True, port=5000)
