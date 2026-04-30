"""
Prediction route — POST /predict
Accepts policy text and returns full AI analysis.
"""

import os
import logging
import joblib
from flask import Blueprint, request, jsonify
from utils.nlp_utils import (
    classify_category,
    extract_keywords,
    generate_summary,
    compute_impact_score,
    get_risk_level,
    validate_policy_text,
)
from utils.db import save_analysis

logger = logging.getLogger(__name__)

predict_bp = Blueprint("predict", __name__)

# ============================================================
# Load ML Models
# ============================================================

MODELS_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "models")

_sentiment_model = None
_change_model = None


def _load_models():
    """Lazy-load ML models."""
    global _sentiment_model, _change_model

    sentiment_path = os.path.join(MODELS_DIR, "sentiment_model.pkl")
    change_path = os.path.join(MODELS_DIR, "change_model.pkl")

    if _sentiment_model is None:
        if os.path.exists(sentiment_path):
            _sentiment_model = joblib.load(sentiment_path)
            logger.info("Loaded sentiment_model.pkl")
        else:
            logger.warning("sentiment_model.pkl not found at %s", sentiment_path)

    if _change_model is None:
        if os.path.exists(change_path):
            _change_model = joblib.load(change_path)
            logger.info("Loaded change_model.pkl")
        else:
            logger.warning("change_model.pkl not found at %s", change_path)


# ============================================================
# Predict Endpoint
# ============================================================

@predict_bp.route("/predict", methods=["POST"])
def predict():
    """
    Analyze a policy text and return classification, sentiment,
    change detection, keywords, summary, and impact score.
    """
    try:
        # Validate input
        data = request.get_json(silent=True)
        if not data or "text" not in data:
            return jsonify({
                "error": "Missing required field 'text' in JSON body."
            }), 400

        text = data["text"].strip()
        if not text:
            return jsonify({
                "error": "The 'text' field cannot be empty."
            }), 400

        if len(text) > 10000:
            return jsonify({
                "error": "Text exceeds maximum length of 10,000 characters."
            }), 400

        # Validate that the text is authentic policy content
        is_valid, validation_error = validate_policy_text(text)
        if not is_valid:
            logger.info("Policy validation failed: %s", validation_error)
            return jsonify({
                "error": validation_error
            }), 400

        # Ensure models are loaded
        _load_models()

        # 1. Category classification (BERT simulation)
        category, confidence = classify_category(text)

        # 2. Sentiment analysis
        if _sentiment_model:
            sentiment = _sentiment_model.predict([text])[0]
        else:
            sentiment = "Neutral"
            logger.warning("Sentiment model not available, defaulting to Neutral")

        # 3. Change detection
        if _change_model:
            change = _change_model.predict([text])[0]
        else:
            change = "Update"
            logger.warning("Change model not available, defaulting to Update")

        # 4. Keyword extraction
        keywords = extract_keywords(text, top_n=8)

        # 5. Summary generation
        summary = generate_summary(
            text,
            category=category,
            change_type=change,
            keywords=keywords,
            max_sentences=3,
        )

        # 6. Impact score computation
        impact_score = compute_impact_score(text, category, sentiment, change)

        # 7. Risk level
        risk_level = get_risk_level(impact_score)

        # Build response
        result = {
            "category": category,
            "confidence": confidence,
            "sentiment": sentiment,
            "change": change,
            "impact_score": impact_score,
            "risk_level": risk_level,
            "keywords": keywords,
            "summary": summary,
        }

        # Save to database
        try:
            save_analysis(result, text)
        except Exception as db_err:
            logger.error("Failed to save analysis to database: %s", str(db_err))
            # Don't fail the request if DB save fails

        logger.info(
            "Analysis complete: category=%s, sentiment=%s, impact=%.1f",
            category, sentiment, impact_score,
        )

        return jsonify(result), 200

    except Exception as e:
        logger.exception("Unexpected error in /predict")
        return jsonify({
            "error": "An internal error occurred during analysis.",
            "details": str(e),
        }), 500
