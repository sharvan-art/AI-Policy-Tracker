"""
History route — GET /history
Returns past analysis results and aggregate stats.
"""

import logging
from flask import Blueprint, jsonify, request
from utils.db import get_history, get_stats

logger = logging.getLogger(__name__)

history_bp = Blueprint("history", __name__)


@history_bp.route("/history", methods=["GET"])
def history():
    """Return analysis history with optional limit."""
    try:
        limit = request.args.get("limit", 50, type=int)
        limit = max(1, min(limit, 200))  # Clamp between 1 and 200

        records = get_history(limit=limit)
        stats = get_stats()

        return jsonify({
            "history": records,
            "stats": stats,
        }), 200

    except Exception as e:
        logger.exception("Error fetching history")
        return jsonify({
            "error": "Failed to retrieve analysis history.",
            "details": str(e),
        }), 500
