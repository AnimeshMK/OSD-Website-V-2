from ..extensions import db
from datetime import datetime, timezone


class ShadowCorpsApplication(db.Model):
    """Shadow Corps campus-ambassador programme application."""

    __tablename__ = "shadow_corps_applications"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    email = db.Column(db.String(200), nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    college = db.Column(db.String(300), nullable=False)
    role = db.Column(db.String(200), nullable=False)
    followers = db.Column(db.String(100), nullable=True)
    experience = db.Column(db.Text, nullable=True)
    motivation = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "email": self.email,
            "phone": self.phone,
            "college": self.college,
            "role": self.role,
            "followers": self.followers,
            "experience": self.experience,
            "motivation": self.motivation,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }

    def to_sheet_row(self):
        return [
            self.created_at.strftime("%Y-%m-%d %H:%M:%S") if self.created_at else "",
            self.name,
            self.email,
            self.phone,
            self.college,
            self.role,
            self.followers or "",
            self.experience or "",
            self.motivation,
        ]

    @staticmethod
    def sheet_headers():
        return [
            "Timestamp", "Name", "Email", "Phone",
            "College/University", "Role/Position", "Social Media Reach",
            "Experience", "Motivation",
        ]
