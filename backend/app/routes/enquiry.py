from flask import Blueprint, request, jsonify

from ..extensions import db
from ..models.enquiry import Enquiry
from ..services.google_sheets import get_sheets_service

enquiry_bp = Blueprint("enquiry", __name__)

SHEET_NAME = "Enquiries"


@enquiry_bp.route("/api/enquiry", methods=["POST"])
def create_enquiry():
    """Handle enquiry form submission (Enquiry page + EnquiryTerminal page)."""
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Invalid or missing JSON body"}), 400

    # ── Validate required fields ─────────────────────────────────────
    required = ["name", "email", "service", "details"]
    missing = [f for f in required if not data.get(f, "").strip()]
    if missing:
        return jsonify({"error": f"Missing required fields: {', '.join(missing)}"}), 400

    # ── Save to database ─────────────────────────────────────────────
    entry = Enquiry(
        name=data["name"].strip(),
        email=data["email"].strip(),
        org=data.get("org", "").strip() or None,
        service=data["service"].strip(),
        details=data["details"].strip(),
    )
    db.session.add(entry)
    db.session.commit()

    # ── Append to Google Sheet ───────────────────────────────────────
    sheets = get_sheets_service()
    
    # Construct payload for Google Apps Script Web App
    payload = {
        "formType": "Enquiry",
        "name": data["name"],
        "email": data["email"],
        "college": data.get("org", ""),
        "role": data.get("service", ""),
        "experience": data.get("details", "")
    }
    
    sheets.send_to_script(payload)

    return jsonify({"message": "Enquiry submitted successfully", "data": entry.to_dict()}), 201
