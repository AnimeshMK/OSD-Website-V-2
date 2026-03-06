from flask import Blueprint, request, jsonify

from ..extensions import db
from ..models.shadow_corps import ShadowCorpsApplication
from ..services.google_sheets import get_sheets_service

shadow_corps_bp = Blueprint("shadow_corps", __name__)

SHEET_NAME = "Shadow Corps"


@shadow_corps_bp.route("/api/shadow-corps", methods=["POST"])
def create_shadow_corps_application():
    """Handle Shadow Corps form submission."""
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Invalid or missing JSON body"}), 400

    # ── Validate required fields ─────────────────────────────────────
    required = ["name", "email", "phone", "college", "role", "motivation"]
    missing = [f for f in required if not data.get(f, "").strip()]
    if missing:
        return jsonify({"error": f"Missing required fields: {', '.join(missing)}"}), 400

    # ── Save to database ─────────────────────────────────────────────
    entry = ShadowCorpsApplication(
        name=data["name"].strip(),
        email=data["email"].strip(),
        phone=data["phone"].strip(),
        college=data["college"].strip(),
        role=data["role"].strip(),
        followers=data.get("followers", "").strip() or None,
        experience=data.get("experience", "").strip() or None,
        motivation=data["motivation"].strip(),
    )
    db.session.add(entry)
    db.session.commit()

    # ── Append to Google Sheet ───────────────────────────────────────
    sheets = get_sheets_service()
    
    # Construct payload for Google Apps Script Web App
    payload = {
        "formType": "Shadow Corps",
        "name": data["name"],
        "email": data["email"],
        "phone": data["phone"],
        "college": data["college"],
        "role": data["role"],
        "followers": data.get("followers", ""),
        "experience": data.get("experience", ""),
        "motivation": data["motivation"],
    }
    sheets.send_to_script(payload)

    return (
        jsonify({"message": "Shadow Corps application submitted successfully", "data": entry.to_dict()}),
        201,
    )
