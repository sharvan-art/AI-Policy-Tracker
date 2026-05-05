# AI Policy Tracker and Impact Analyzer

AI Policy Tracker and Impact Analyzer is an AI/ML and NLP based web application that analyzes policy text and converts it into clear, visual, and human-readable insights.

The user can enter a policy, rule, guideline, framework, or government/institutional decision. The system returns category, sentiment, change type, keywords, summary, impact score, risk level, and dashboard graphs.

## Main Features

- Policy text analysis using Python NLP utilities
- Sentiment analysis using TF-IDF and Logistic Regression
- Policy change detection using TF-IDF and Logistic Regression
- Category classification for Education, Health, Economy, and Technology
- Keyword extraction from policy text
- Human-readable AI summary
- Impact score from 0 to 10
- Risk level such as Minimal, Low, Medium, High, or Critical
- Dashboard with saved analysis history and graphs
- Separate Dashboard, Analysis, and Results pages

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, CSS, Recharts, Lucide React |
| Backend | Python, Flask, Flask-CORS |
| Machine Learning | scikit-learn, TF-IDF, Logistic Regression |
| NLP Logic | Keyword extraction, rule-based summary, impact scoring |
| Database | SQLite |

## AI/ML Algorithms Used

### 1. TF-IDF Vectorizer

TF-IDF converts policy text into numerical features. It gives more importance to useful words and less importance to very common words.

### 2. Logistic Regression

Logistic Regression is used for two classification tasks:

- Sentiment analysis: Positive, Negative, or Neutral
- Change type detection: New Policy, Amendment, Repeal, or Update

### 3. Rule-Based NLP

Some parts use rule-based NLP logic:

- Category scoring
- Keyword extraction
- Summary generation
- Impact score calculation
- Risk level mapping

The category module is built in a BERT-style structure for future improvement, but the current implementation uses transparent keyword-based scoring.

## Project Pages

### Dashboard

Shows total analyses, average impact, high-risk count, latest category, recent history, and aggregate graphs.

### Analysis

Allows the user to enter any meaningful policy text and analyze it. Sample policies are also available for quick demo.

### Results

Displays AI summary, source text, category, confidence, sentiment, change type, keywords, impact score, risk level, and result graphs.

## Folder Structure

```text
AI-Policy-Tracker/
  backend/
    app.py
    requirements.txt
    train_models.py
    models/
    routes/
    utils/
  frontend/
    package.json
    src/
    public/
```

## How to Run the Project

### 1. Run Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

Backend runs on:

```text
http://localhost:5000
```

### 2. Run Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## API Endpoints

| Endpoint | Method | Purpose |
| --- | --- | --- |
| `/` | GET | Backend health check |
| `/predict` | POST | Analyze policy text |
| `/history` | GET | Fetch analysis history and dashboard stats |
| `/model-info` | GET | Fetch model information |

## Example Input

```text
Government has increased scholarship for students from low-income families.
```

## Example Output

The system can identify this as an education-related policy, detect a positive tone, extract keywords like scholarship and students, generate a simple summary, and show impact/risk analysis with graphs.

## Group Project Role Division

| Member | Role |
| --- | --- |
| Member 1 | Frontend, UI, Dashboard, Analysis page, Results page |
| Member 2 | Backend, Flask API, SQLite database, integration |
| Member 3 | AI/ML models, NLP utilities, summary, impact score, graphs |

## Future Scope

- Add a fully trained BERT or transformer model
- Add more policy categories
- Add PDF upload for full policy documents
- Add user login and personal history
- Add multilingual support
- Add export options for PDF, CSV, and Word reports

## Project Status

This project is prepared as an AI Essentials group project for classroom presentation and demonstration.
