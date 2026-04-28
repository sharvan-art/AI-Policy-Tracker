"""
SQLite database utility for storing analysis history.
"""

import sqlite3
import os
import json
from datetime import datetime

DB_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "policy_tracker.db")


def get_connection():
    """Get a database connection with row factory."""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    """Initialize the database and create tables if they don't exist."""
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS analysis_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            text TEXT NOT NULL,
            category TEXT NOT NULL,
            confidence REAL NOT NULL,
            sentiment TEXT NOT NULL,
            change_type TEXT NOT NULL,
            impact_score REAL NOT NULL,
            risk_level TEXT NOT NULL,
            keywords TEXT NOT NULL,
            summary TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    conn.commit()
    conn.close()


def save_analysis(result, text):
    """Save an analysis result to the database."""
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO analysis_history 
        (text, category, confidence, sentiment, change_type, impact_score, risk_level, keywords, summary)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        text,
        result["category"],
        result["confidence"],
        result["sentiment"],
        result["change"],
        result["impact_score"],
        result["risk_level"],
        json.dumps(result["keywords"]),
        result["summary"],
    ))
    conn.commit()
    conn.close()


def get_history(limit=50):
    """Retrieve analysis history from the database."""
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT * FROM analysis_history 
        ORDER BY created_at DESC 
        LIMIT ?
    """, (limit,))
    rows = cursor.fetchall()
    conn.close()

    history = []
    for row in rows:
        entry = dict(row)
        entry["keywords"] = json.loads(entry["keywords"])
        history.append(entry)
    return history


def get_stats():
    """Get aggregate statistics for the dashboard."""
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT COUNT(*) as total FROM analysis_history")
    total = cursor.fetchone()["total"]

    cursor.execute("""
        SELECT category FROM analysis_history 
        ORDER BY created_at DESC LIMIT 1
    """)
    last_row = cursor.fetchone()
    last_category = last_row["category"] if last_row else "N/A"

    cursor.execute("SELECT AVG(impact_score) as avg_impact FROM analysis_history")
    avg_row = cursor.fetchone()
    avg_impact = round(avg_row["avg_impact"], 1) if avg_row["avg_impact"] else 0

    conn.close()
    return {
        "total_analyses": total,
        "last_category": last_category,
        "avg_impact_score": avg_impact,
    }
