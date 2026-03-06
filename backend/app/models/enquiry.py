from ..extensions import db
from datetime import datetime, timezone


class Enquiry(db.Model):
    """Service enquiry submitted from the Enquiry / EnquiryTerminal page."""

    __tablename__ = "enquiries"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    email = db.Column(db.String(200), nullable=False)
    org = db.Column(db.String(200), nullable=True)
    service = db.Column(db.String(200), nullable=False)
    details = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "email": self.email,
            "org": self.org,
            "service": self.service,
            "details": self.details,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }

    def to_sheet_row(self):
        """Return a flat list for appending to Google Sheets."""
        return [
            self.created_at.strftime("%Y-%m-%d %H:%M:%S") if self.created_at else "",
            self.name,
            self.email,
            self.org or "",
            self.service,
            self.details,
        ]

    @staticmethod
    def sheet_headers():
        return ["Timestamp", "Name", "Email", "Organization", "Service", "Details"]
