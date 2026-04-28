"""
AI Public Policy Change Tracker & Impact Analyzer
Main Flask Application
"""

import os
import logging
from flask import Flask
from flask_cors import CORS

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)


def create_app():
    """Application factory."""
    app = Flask(__name__)

    # Enable CORS for React frontend
    CORS(app, resources={r"/*": {"origins": "*"}})

    # Register blueprints
    from routes.predict import predict_bp
    from routes.history import history_bp
    from routes.model_info import model_info_bp

    app.register_blueprint(predict_bp)
    app.register_blueprint(history_bp)
    app.register_blueprint(model_info_bp)

    # Initialize database
    from utils.db import init_db
    init_db()
    logger.info("Database initialized.")

    # Health check
    @app.route("/", methods=["GET"])
    def health():
        return {"status": "ok", "service": "AI Policy Tracker API"}, 200

    # Global error handlers
    @app.errorhandler(404)
    def not_found(e):
        return {"error": "Endpoint not found."}, 404

    @app.errorhandler(405)
    def method_not_allowed(e):
        return {"error": "Method not allowed."}, 405

    @app.errorhandler(500)
    def internal_error(e):
        logger.exception("Unhandled server error")
        return {"error": "Internal server error."}, 500

    return app


if __name__ == "__main__":
    app = create_app()
    port = int(os.environ.get("PORT", 5000))
    logger.info("Starting AI Policy Tracker API on port %d", port)
    app.run(host="0.0.0.0", port=port, debug=True)
