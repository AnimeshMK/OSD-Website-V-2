from ..extensions import db
from datetime import datetime, timezone


class InternshipApplication(db.Model):
    """Internship programme application."""

    __tablename__ = "internship_applications"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    email = db.Column(db.String(200), nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    education = db.Column(db.String(300), nullable=False)
    degree = db.Column(db.String(200), nullable=False)
    duration = db.Column(db.String(50), nullable=False)
    skills = db.Column(db.Text, nullable=False)
    motivation = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "email": self.email,
            "phone": self.phone,
            "education": self.education,
            "degree": self.degree,
            "duration": self.duration,
            "skills": self.skills,
            "motivation": self.motivation,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }

    def to_sheet_row(self):
        return [
            self.created_at.strftime("%Y-%m-%d %H:%M:%S") if self.created_at else "",
            self.name,
            self.email,
            self.phone,
            self.education,
            self.degree,
            self.duration,
            self.skills,
            self.motivation,
        ]

    @staticmethod
    def sheet_headers():
        return [
            "Timestamp", "Name", "Email", "Phone",
            "College/University", "Degree & Year", "Duration",
            "Skills", "Motivation",
        ]
