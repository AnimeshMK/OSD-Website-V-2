import os
from flask import Flask
from flask_cors import CORS

from .config import Config
from .extensions import db


def create_app():
    """Application factory."""
    app = Flask(__name__)
    app.config.from_object(Config)

    # ── Allow requests from any origin (e.g. Vite dev server) ────────
    CORS(app)

    # ── Initialise extensions ────────────────────────────────────────
    db.init_app(app)

    # ── Register blueprints ──────────────────────────────────────────
    from .routes.enquiry import enquiry_bp
    from .routes.training import training_bp
    from .routes.internship import internship_bp
    from .routes.shadow_corps import shadow_corps_bp

    app.register_blueprint(enquiry_bp)
    app.register_blueprint(training_bp)
    app.register_blueprint(internship_bp)
    app.register_blueprint(shadow_corps_bp)

    # ── Create database tables ───────────────────────────────────────
    with app.app_context():
        # Ensure instance folder exists
        os.makedirs(os.path.join(app.root_path, "..", "instance"), exist_ok=True)

        # Import all models so SQLAlchemy sees them
        from .models import enquiry, training, internship, shadow_corps  # noqa: F401
        db.create_all()

        # Initialise Google Sheets service
        from .services.google_sheets import init_sheets_service
        init_sheets_service(app)

    return app
