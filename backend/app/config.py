import os

basedir = os.path.abspath(os.path.dirname(__file__))


class Config:
    """Flask application configuration."""

    SECRET_KEY = os.environ.get("SECRET_KEY", "osd-dev-secret-key-change-in-prod")

    # ── SQLite database ──────────────────────────────────────────────
    SQLALCHEMY_DATABASE_URI = os.environ.get(
        "DATABASE_URL",
        "sqlite:///" + os.path.join(basedir, "..", "instance", "osd.db"),
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # ── Google Sheets (Apps Script Web App) ──────────────────────────
    GOOGLE_APPS_SCRIPT_URL = os.environ.get("GOOGLE_APPS_SCRIPT_URL", "")
