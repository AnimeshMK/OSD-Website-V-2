from flask import Blueprint, request, jsonify

from ..extensions import db
from ..models.training import TrainingApplication
from ..services.google_sheets import get_sheets_service

training_bp = Blueprint("training", __name__)

SHEET_NAME = "Training Programs"


@training_bp.route("/api/training", methods=["POST"])
def create_training_application():
    """Handle Training Programme form submission."""
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Invalid or missing JSON body"}), 400

    # ── Validate required fields ─────────────────────────────────────
    required = ["name", "email", "phone", "duration", "motivation"]
    missing = [f for f in required if not data.get(f, "").strip()]
    if missing:
        return jsonify({"error": f"Missing required fields: {', '.join(missing)}"}), 400

    # ── Save to database ─────────────────────────────────────────────
    entry = TrainingApplication(
        name=data["name"].strip(),
        email=data["email"].strip(),
        phone=data["phone"].strip(),
        education=data.get("education", "").strip() or None,
        experience=data.get("experience", "").strip() or None,
        duration=data["duration"].strip(),
        motivation=data["motivation"].strip(),
    )
    db.session.add(entry)
    db.session.commit()

    # ── Append to Google Sheet ───────────────────────────────────────
    sheets = get_sheets_service()
    
    # Construct payload for Google Apps Script Web App
    # Maps exactly to Apps Script expected properties
    payload = {
        "formType": "Training Program",
        "name": data["name"],
        "email": data["email"],
        "phone": data["phone"],
        "education": data.get("education", ""),
        "experience": data.get("experience", ""),
        "duration": data["duration"],
        "motivation": data["motivation"],
    }
    sheets.send_to_script(payload)

    return (
        jsonify({"message": "Training application submitted successfully", "data": entry.to_dict()}),
        201,
    )
