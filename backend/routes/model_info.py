"""
Model Info route — GET /model-info
Returns metadata about the AI models used.
"""

import logging
from flask import Blueprint, jsonify

logger = logging.getLogger(__name__)

model_info_bp = Blueprint("model_info", __name__)


@model_info_bp.route("/model-info", methods=["GET"])
def model_info():
    """Return information about the models powering the analyzer."""
    try:
        return jsonify({
            "model": "BERT + ML models",
            "categories": ["Education", "Health", "Economy", "Technology"],
            "features": [
                "Classification",
                "Sentiment",
                "Change Detection",
                "Impact Score",
            ],
        }), 200

    except Exception as e:
        logger.exception("Error in /model-info")
        return jsonify({
            "error": "Failed to retrieve model information.",
            "details": str(e),
        }), 500
