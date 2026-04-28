"""
Train and save sentiment_model.pkl and change_model.pkl
These are scikit-learn models trained on sample policy data.
Run: python train_models.py
"""

import os
import joblib
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline

# ============================================================
# Sentiment Model Training
# ============================================================

sentiment_texts = [
    # Positive
    "The new education reform will greatly benefit students across the country",
    "Healthcare improvements have led to better patient outcomes",
    "Economic growth has accelerated thanks to new trade policies",
    "Technology investment will create thousands of new jobs",
    "The policy ensures equal access to quality education for all children",
    "New funding for hospitals will improve care significantly",
    "Tax reforms are boosting small business growth",
    "Digital infrastructure expansion will connect rural communities",
    "Increased teacher salaries will attract top talent to education",
    "Universal healthcare coverage will reduce mortality rates",
    "Free trade agreements are opening new markets for exporters",
    "Renewable energy incentives will lower electricity costs",
    "Scholarship programs will increase university enrollment",
    "Mental health funding will improve access to counseling services",
    "Innovation grants will accelerate startup growth",
    "Smart city initiatives will improve urban quality of life",
    "Investment in early childhood education shows excellent returns",
    "Preventive care programs reduce long-term healthcare costs",
    "Microfinance policies help lift families out of poverty",
    "Open data initiatives increase government transparency",
    # Negative
    "Budget cuts to schools will harm educational quality",
    "The healthcare system is overwhelmed and underfunded",
    "Rising inflation is devastating middle-class families",
    "Privacy concerns with new surveillance technology are alarming",
    "Teacher layoffs will increase class sizes dramatically",
    "Hospital closures in rural areas will leave patients without care",
    "Unemployment is rising due to poor economic policies",
    "Cybersecurity threats are not being adequately addressed",
    "Defunding public libraries will reduce access to knowledge",
    "Prescription drug prices continue to rise unchecked",
    "Trade wars are hurting farmers and exporters",
    "Social media misinformation spreads unchecked",
    "School infrastructure is crumbling without maintenance funds",
    "Emergency rooms are overcrowded and understaffed",
    "National debt is spiraling out of control",
    "AI regulation gaps leave consumers vulnerable",
    "Standardized testing policies are failing students",
    "Insurance gaps leave millions without medical coverage",
    "Income inequality continues to widen",
    "Data breaches expose millions of citizens personal information",
    # Neutral
    "The committee will review the proposed education standards",
    "Health officials are monitoring the situation closely",
    "The central bank announced its quarterly review schedule",
    "A new technology advisory board has been established",
    "The education department released its annual report",
    "Health inspectors completed routine facility assessments",
    "The budget committee will meet next Thursday",
    "A technology standards review is underway",
    "Census data collection procedures were updated",
    "The regulatory framework is being evaluated",
]

sentiment_labels = (
    ["Positive"] * 20 + ["Negative"] * 20 + ["Neutral"] * 10
)

print("Training sentiment model...")
sentiment_pipeline = Pipeline([
    ("tfidf", TfidfVectorizer(max_features=5000, ngram_range=(1, 2), stop_words="english")),
    ("clf", LogisticRegression(max_iter=1000, C=1.0, random_state=42)),
])
sentiment_pipeline.fit(sentiment_texts, sentiment_labels)

# ============================================================
# Change Detection Model Training
# ============================================================

change_texts = [
    # New Policy
    "The government introduces a new policy for digital education",
    "A new regulation has been enacted for data privacy",
    "New legislation mandates renewable energy targets",
    "The administration launches a new healthcare initiative",
    "New standards have been established for AI ethics",
    "The government introduces a new tax bracket for high earners",
    "A new cybersecurity framework has been established",
    "New building codes have been introduced for earthquake safety",
    "The ministry launches a new apprenticeship program",
    "A new international trade agreement has been signed",
    "Newly proposed legislation aims to regulate cryptocurrency",
    "The government unveils a new national AI strategy",
    "A new environmental protection agency is being created",
    "New guidelines for autonomous vehicle testing released",
    "The government proposes a new digital identity system",
    # Amendment
    "The existing education act has been amended to include coding",
    "Healthcare regulations were updated to cover telemedicine",
    "The tax code was revised to include new deductions",
    "Technology export rules have been modified",
    "The labor law was amended to include gig workers",
    "Environmental regulations were updated with stricter emissions limits",
    "The privacy act has been revised to include biometric data",
    "Building safety codes were amended after recent incidents",
    "Immigration rules have been updated for skilled workers",
    "The telecommunications act was revised for 5G spectrum allocation",
    "Amendments to the banking act strengthen consumer protections",
    "The education curriculum was updated to include climate science",
    "Healthcare billing rules were modified to increase transparency",
    "Trade regulations were revised to address supply chain issues",
    "The intellectual property act was amended for digital content",
    # Repeal
    "The outdated telecommunications act has been repealed",
    "Previous restrictions on renewable energy were removed",
    "The government repealed the controversial surveillance law",
    "Old trade barriers have been eliminated",
    "The sunset clause terminated the temporary tax incentive",
    "Obsolete environmental waivers have been rescinded",
    "The previous administration's immigration order was revoked",
    "Legacy banking regulations from the 1990s were repealed",
    "Outdated zoning restrictions were eliminated",
    "The controversial social media censorship law was repealed",
    "Previous data localization requirements were removed",
    "The mandatory minimum sentencing law was repealed",
    "Old technology export restrictions were lifted",
    "The controversial education testing mandate was repealed",
    "Previous healthcare coverage limitations were removed",
    # Update
    "Annual review updates to the national curriculum standards",
    "The policy guidelines were refreshed for the current fiscal year",
    "Routine updates to the government procurement procedures",
    "The agency issued its periodic regulatory update",
    "Standard operating procedures were updated for compliance",
    "The ministry released updated guidelines for school safety",
    "Annual healthcare quality metrics have been updated",
    "The budget allocation framework received its yearly update",
    "Technology infrastructure standards were refreshed",
    "The department issued updated guidance on remote work policies",
]

change_labels = (
    ["New Policy"] * 15 + ["Amendment"] * 15 + ["Repeal"] * 15 + ["Update"] * 10
)

print("Training change detection model...")
change_pipeline = Pipeline([
    ("tfidf", TfidfVectorizer(max_features=5000, ngram_range=(1, 2), stop_words="english")),
    ("clf", LogisticRegression(max_iter=1000, C=1.0, random_state=42)),
])
change_pipeline.fit(change_texts, change_labels)

# ============================================================
# Save Models
# ============================================================

models_dir = os.path.join(os.path.dirname(__file__), "models")
os.makedirs(models_dir, exist_ok=True)

sentiment_path = os.path.join(models_dir, "sentiment_model.pkl")
change_path = os.path.join(models_dir, "change_model.pkl")

joblib.dump(sentiment_pipeline, sentiment_path)
joblib.dump(change_pipeline, change_path)

print(f"Saved sentiment model -> {sentiment_path}")
print(f"Saved change model   -> {change_path}")
print("Done!")
