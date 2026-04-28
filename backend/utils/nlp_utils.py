"""
NLP utilities for keyword extraction, summarization, impact scoring,
and BERT-based category classification (rule-based simulation).
"""

import re
import json
import os
import math
from collections import Counter


# ============================================================
# Policy Text Validation
# ============================================================

# Common English words to verify the text is real language (not gibberish)
COMMON_ENGLISH_WORDS = {
    "the", "a", "an", "is", "are", "was", "were", "be", "been", "being",
    "have", "has", "had", "do", "does", "did", "will", "would", "could",
    "should", "may", "might", "shall", "can", "need", "must", "to", "of",
    "in", "for", "on", "with", "at", "by", "from", "as", "into", "through",
    "during", "before", "after", "above", "below", "between", "under",
    "again", "further", "then", "once", "here", "there", "when", "where",
    "why", "how", "all", "each", "every", "both", "few", "more", "most",
    "other", "some", "such", "no", "nor", "not", "only", "own", "same",
    "so", "than", "too", "very", "just", "because", "but", "and", "or",
    "if", "while", "about", "up", "out", "off", "over", "this", "that",
    "these", "those", "it", "its", "he", "she", "they", "them", "their",
    "his", "her", "which", "who", "whom", "what", "we", "our", "you",
    "your", "i", "me", "my", "also", "new", "one", "two", "many",
    "government", "policy", "law", "regulation", "act", "bill", "section",
    "public", "state", "federal", "national", "department", "agency",
    "program", "plan", "proposal", "amendment", "reform", "mandate",
    "order", "executive", "legislative", "judicial", "court", "congress",
    "senate", "house", "committee", "authority", "official", "council",
    "minister", "president", "governor", "mayor", "city", "county",
    "country", "nation", "people", "citizen", "resident", "community",
    "service", "system", "right", "rights", "freedom", "protection",
    "security", "safety", "compliance", "enforcement", "implementation",
    "provision", "standard", "requirement", "rule", "guideline",
    "budget", "fund", "funding", "tax", "revenue", "cost", "spend",
    "spending", "investment", "economic", "financial", "fiscal",
    "health", "education", "environment", "energy", "technology",
    "defense", "infrastructure", "transportation", "housing",
    "social", "welfare", "labor", "employment", "trade", "commerce",
    "agriculture", "industry", "development", "research", "science",
    "data", "information", "digital", "cyber", "internet", "privacy",
    "medical", "hospital", "insurance", "school", "university",
    "student", "teacher", "climate", "pollution", "emission",
    "market", "economy", "growth", "rate", "percent", "million",
    "billion", "year", "years", "annual", "report", "review",
    "analysis", "impact", "effect", "change", "measure", "action",
    "decision", "process", "practice", "strategy", "framework",
    "agreement", "treaty", "convention", "protocol", "directive",
    "not", "shall", "must", "will", "may", "under", "within",
    "according", "based", "including", "following", "provide",
    "ensure", "establish", "require", "determine", "apply",
    "consider", "recommend", "support", "promote", "protect",
    "reduce", "increase", "improve", "develop", "create",
    "maintain", "manage", "monitor", "evaluate", "assess",
    "make", "take", "give", "get", "set", "put", "come", "go",
    "know", "think", "say", "see", "use", "find", "tell", "ask",
    "work", "seem", "feel", "try", "leave", "call", "keep",
    "let", "begin", "show", "hear", "play", "run", "move",
    "live", "believe", "hold", "bring", "happen", "write", "sit",
    "stand", "lose", "pay", "meet", "include", "continue", "learn",
    "change", "lead", "understand", "watch", "follow", "stop",
    "speak", "read", "allow", "add", "grow", "open", "walk",
    "offer", "remember", "love", "help", "start", "turn",
    "like", "long", "great", "small", "large", "good", "bad",
    "first", "last", "next", "old", "young", "important", "high",
    "low", "big", "different", "local", "major", "better", "best",
    "right", "left", "part", "place", "case", "week", "company",
    "group", "problem", "fact", "hand", "world", "life", "day",
    "time", "way", "thing", "man", "woman", "child", "number",
    "point", "home", "water", "room", "area", "money", "story",
    "word", "family", "head", "body", "side", "end", "member",
    "line", "car", "night", "real", "name", "food", "book",
}

# Policy-specific vocabulary (words that indicate policy-related content)
POLICY_VOCABULARY = {
    "policy", "law", "regulation", "act", "bill", "legislation", "statute",
    "mandate", "directive", "decree", "ordinance", "resolution", "amendment",
    "reform", "compliance", "enforcement", "provision", "clause", "section",
    "government", "federal", "state", "national", "municipal", "authority",
    "agency", "department", "ministry", "commission", "council", "committee",
    "congress", "senate", "parliament", "legislature", "executive", "judicial",
    "tax", "budget", "fiscal", "revenue", "funding", "subsidy", "tariff",
    "regulation", "regulatory", "deregulation", "oversight", "accountability",
    "public", "citizen", "rights", "welfare", "social", "economic", "political",
    "healthcare", "education", "environment", "infrastructure", "defense",
    "security", "privacy", "trade", "commerce", "labor", "employment",
    "immigration", "housing", "transportation", "energy", "agriculture",
    "technology", "digital", "cyber", "data", "innovation", "research",
    "climate", "emission", "pollution", "conservation", "sustainability",
    "insurance", "pension", "benefit", "eligibility", "entitlement",
    "court", "ruling", "verdict", "precedent", "constitutional", "legal",
    "implement", "enforce", "require", "prohibit", "ban", "restrict",
    "permit", "authorize", "approve", "ratify", "repeal", "revoke",
    "allocate", "appropriate", "distribute", "administer", "oversee",
    "sanction", "penalty", "fine", "violation", "offense", "criminal",
    "standard", "guideline", "framework", "protocol", "procedure",
    "assess", "evaluate", "review", "audit", "inspect", "investigate",
    "stakeholder", "constituency", "jurisdiction", "sovereign", "treaty",
    "agreement", "convention", "protocol", "bilateral", "multilateral",
    "sector", "industry", "market", "economy", "inflation", "gdp",
    "school", "university", "hospital", "vaccine", "patient", "doctor",
    "medical", "pharmaceutical", "clinical", "diagnosis", "treatment",
}


def validate_policy_text(text):
    """
    Validate that the input text is authentic, meaningful policy content.
    Returns (is_valid, error_message).
    """
    text = text.strip()

    # 1. Minimum length check
    if len(text) < 20:
        return False, "Text is too short. Please enter at least 20 characters."

    # 2. Minimum word count
    words = text.split()
    if len(words) < 8:
        return False, (
            "Text is too short. Please enter at least 8 words "
            "for meaningful policy analysis."
        )

    # 3. Check for real English words (detect gibberish)
    alpha_words = re.findall(r"\b[a-zA-Z]{2,}\b", text.lower())
    if not alpha_words:
        return False, (
            "No recognizable words found. "
            "Please enter valid English policy text."
        )

    recognized_count = sum(
        1 for w in alpha_words if w in COMMON_ENGLISH_WORDS
    )
    recognition_ratio = recognized_count / len(alpha_words)

    if recognition_ratio < 0.3:
        return False, (
            "The text does not appear to contain valid English content. "
            "Please enter authentic policy text for analysis."
        )

    # 4. Check for policy-related vocabulary
    text_words_set = set(w.lower() for w in re.findall(r"\b[a-zA-Z]{2,}\b", text))
    policy_matches = text_words_set & POLICY_VOCABULARY
    has_policy_content = len(policy_matches) >= 2

    if not has_policy_content:
        return False, (
            "The text does not appear to be policy-related content. "
            "Please enter text about public policy, legislation, regulations, "
            "or government actions for analysis."
        )

    # 5. Check for excessive repetition (spam detection)
    if alpha_words:
        unique_ratio = len(set(alpha_words)) / len(alpha_words)
        if unique_ratio < 0.15:
            return False, (
                "The text appears to contain excessive repetition. "
                "Please enter genuine policy text."
            )

    return True, None


# ============================================================
# Category Classification (simulates BERT output)
# ============================================================

# Load label map from BERT config
_config_path = os.path.join(
    os.path.dirname(os.path.dirname(__file__)), "models", "bert_model", "config.json"
)
with open(_config_path, "r") as f:
    _bert_config = json.load(f)
    LABEL_MAP = _bert_config["label_map"]

# Keyword dictionaries for rule-based classification
CATEGORY_KEYWORDS = {
    "Education": [
        "education", "school", "student", "teacher", "university", "learning",
        "curriculum", "classroom", "academic", "college", "scholarship",
        "literacy", "enrollment", "tuition", "examination", "pedagogy",
        "diploma", "degree", "campus", "preschool", "kindergarten",
        "library", "textbook", "lecture", "training", "skill",
    ],
    "Health": [
        "health", "hospital", "medical", "patient", "doctor", "healthcare",
        "disease", "treatment", "vaccine", "pharmaceutical", "mental",
        "wellness", "clinical", "nursing", "therapy", "diagnosis",
        "insurance", "medicare", "epidemic", "pandemic", "nutrition",
        "surgery", "prescription", "drug", "mortality", "care",
    ],
    "Economy": [
        "economy", "economic", "tax", "budget", "finance", "trade",
        "inflation", "gdp", "employment", "unemployment", "market",
        "investment", "fiscal", "monetary", "debt", "revenue",
        "subsidy", "tariff", "export", "import", "wage",
        "income", "poverty", "growth", "recession", "banking",
    ],
    "Technology": [
        "technology", "digital", "software", "cyber", "internet", "ai",
        "artificial intelligence", "data", "privacy", "innovation",
        "automation", "algorithm", "computing", "cloud", "blockchain",
        "startup", "silicon", "app", "platform", "broadband",
        "5g", "robotics", "machine learning", "iot", "surveillance",
    ],
}


def classify_category(text):
    """
    Classify policy text into a category with confidence score.
    Simulates BERT model output using keyword matching with scoring.
    """
    text_lower = text.lower()
    scores = {}

    for category, keywords in CATEGORY_KEYWORDS.items():
        score = 0
        for keyword in keywords:
            # Count occurrences, weight by keyword length (longer = more specific)
            count = text_lower.count(keyword)
            if count > 0:
                weight = 1 + (len(keyword) / 15)
                score += count * weight
        scores[category] = score

    total = sum(scores.values())
    if total == 0:
        return "Technology", 0.45  # Default with low confidence

    # Normalize to probabilities
    probs = {k: v / total for k, v in scores.items()}
    best_category = max(probs, key=probs.get)
    confidence = probs[best_category]

    # Scale confidence to a more realistic range (0.55 - 0.98)
    confidence = 0.55 + (confidence * 0.43)
    confidence = min(confidence, 0.98)

    return best_category, round(confidence, 4)


# ============================================================
# Keyword Extraction (TF-IDF inspired)
# ============================================================

# Common English stop words
STOP_WORDS = {
    "the", "a", "an", "is", "are", "was", "were", "be", "been", "being",
    "have", "has", "had", "do", "does", "did", "will", "would", "could",
    "should", "may", "might", "shall", "can", "need", "must", "to", "of",
    "in", "for", "on", "with", "at", "by", "from", "as", "into", "through",
    "during", "before", "after", "above", "below", "between", "under",
    "again", "further", "then", "once", "here", "there", "when", "where",
    "why", "how", "all", "each", "every", "both", "few", "more", "most",
    "other", "some", "such", "no", "nor", "not", "only", "own", "same",
    "so", "than", "too", "very", "just", "because", "but", "and", "or",
    "if", "while", "about", "up", "out", "off", "over", "this", "that",
    "these", "those", "it", "its", "he", "she", "they", "them", "their",
    "his", "her", "which", "who", "whom", "what", "we", "our", "you",
    "your", "i", "me", "my", "also", "new", "one", "two", "many",
}


def extract_keywords(text, top_n=8):
    """Extract top keywords using TF-based scoring."""
    # Tokenize: keep only alphabetical tokens
    words = re.findall(r"\b[a-zA-Z]{3,}\b", text.lower())
    filtered = [w for w in words if w not in STOP_WORDS]

    if not filtered:
        return []

    # Count term frequencies
    counter = Counter(filtered)

    # Score: TF * IDF-like weight (favor less common but meaningful words)
    scored = {}
    total_words = len(filtered)
    for word, count in counter.items():
        tf = count / total_words
        # Give higher weight to longer, more specific words
        length_bonus = 1 + (len(word) - 3) * 0.15
        scored[word] = tf * length_bonus

    # Sort by score descending
    ranked = sorted(scored.items(), key=lambda x: x[1], reverse=True)
    return [word for word, _ in ranked[:top_n]]


# ============================================================
# Summarization (extractive, rule-based)
# ============================================================

def generate_summary(text, max_sentences=3):
    """
    Generate an extractive summary by selecting the most important sentences.
    """
    # Split into sentences
    sentences = re.split(r"(?<=[.!?])\s+", text.strip())
    if len(sentences) <= max_sentences:
        return text.strip()

    # Score sentences by keyword density and position
    keywords = set(extract_keywords(text, top_n=15))
    scored = []
    for i, sentence in enumerate(sentences):
        words = re.findall(r"\b[a-zA-Z]{3,}\b", sentence.lower())
        if not words:
            continue
        keyword_ratio = sum(1 for w in words if w in keywords) / len(words)
        position_bonus = 1.0 / (1 + i * 0.3)  # Earlier sentences get bonus
        length_penalty = 1.0 if 5 <= len(words) <= 30 else 0.7
        score = (keyword_ratio + position_bonus) * length_penalty
        scored.append((i, sentence, score))

    scored.sort(key=lambda x: x[2], reverse=True)
    top = sorted(scored[:max_sentences], key=lambda x: x[0])  # Restore order

    summary = " ".join(s[1] for s in top)
    return summary


# ============================================================
# Impact Score Computation
# ============================================================

# High-impact indicator words
HIGH_IMPACT_WORDS = [
    "mandate", "require", "ban", "prohibit", "enforce", "penalty",
    "fine", "criminal", "universal", "nationwide", "billion", "million",
    "emergency", "crisis", "reform", "overhaul", "fundamental",
    "unprecedented", "historic", "dramatic", "massive", "sweeping",
    "radical", "transform", "revolution", "comprehensive",
]

LOW_IMPACT_WORDS = [
    "review", "consider", "suggest", "recommend", "study",
    "pilot", "voluntary", "optional", "minor", "small",
    "gradual", "incremental", "preliminary", "exploratory",
]


def compute_impact_score(text, category, sentiment, change_type):
    """
    Compute a policy impact score from 0 to 10.
    Based on text indicators, category, sentiment, and change type.
    """
    text_lower = text.lower()
    score = 5.0  # Base score

    # Text-based adjustments
    high_count = sum(1 for w in HIGH_IMPACT_WORDS if w in text_lower)
    low_count = sum(1 for w in LOW_IMPACT_WORDS if w in text_lower)
    score += high_count * 0.6
    score -= low_count * 0.4

    # Change type adjustments
    change_weights = {
        "New Policy": 1.2,
        "Repeal": 1.0,
        "Amendment": 0.5,
        "Update": 0.2,
    }
    score += change_weights.get(change_type, 0.3)

    # Sentiment intensity adjustment
    if sentiment == "Negative":
        score += 0.8  # Negative policies often signal bigger disruption
    elif sentiment == "Positive":
        score += 0.3

    # Length bonus (longer texts tend to describe more impactful policies)
    word_count = len(text.split())
    if word_count > 100:
        score += 0.5
    elif word_count > 50:
        score += 0.3

    # Clamp to 0-10
    score = max(0.0, min(10.0, round(score, 1)))
    return score


def get_risk_level(impact_score):
    """Determine risk level from impact score."""
    if impact_score >= 8:
        return "Critical"
    elif impact_score >= 6:
        return "High"
    elif impact_score >= 4:
        return "Medium"
    elif impact_score >= 2:
        return "Low"
    else:
        return "Minimal"
