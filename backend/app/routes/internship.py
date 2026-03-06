from flask import Blueprint, request, jsonify

from ..extensions import db
from ..models.internship import InternshipApplication
from ..services.google_sheets import get_sheets_service

internship_bp = Blueprint("internship", __name__)

SHEET_NAME = "Internship Programs"


@internship_bp.route("/api/internship", methods=["POST"])
def create_internship_application():
    """Handle Internship Programme form submission."""
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Invalid or missing JSON body"}), 400

    # ── Validate required fields ─────────────────────────────────────
    required = ["name", "email", "phone", "education", "degree", "duration", "skills", "motivation"]
    missing = [f for f in required if not data.get(f, "").strip()]
    if missing:
        return jsonify({"error": f"Missing required fields: {', '.join(missing)}"}), 400

    # ── Save to database ─────────────────────────────────────────────
    entry = InternshipApplication(
        name=data["name"].strip(),
        email=data["email"].strip(),
        phone=data["phone"].strip(),
        education=data["education"].strip(),
        degree=data["degree"].strip(),
        duration=data["duration"].strip(),
        skills=data["skills"].strip(),
        motivation=data["motivation"].strip(),
    )
    db.session.add(entry)
    db.session.commit()

    # ── Append to Google Sheet ───────────────────────────────────────
    sheets = get_sheets_service()
    
    # Construct payload for Google Apps Script Web App
    payload = {
        "formType": "Internship Program",
        "name": data["name"],
        "email": data["email"],
        "phone": data["phone"],
        "education": data["education"],
        "degree": data["degree"],
        "duration": data["duration"],
        "skills": data["skills"],
        "motivation": data["motivation"],
    }
    sheets.send_to_script(payload)

    return (
        jsonify({"message": "Internship application submitted successfully", "data": entry.to_dict()}),
        201,
    )
