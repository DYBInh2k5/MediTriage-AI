# MediTriage AI 🏥

[![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![spaCy](https://img.shields.io/badge/spaCy-09A3D5?style=for-the-badge&logo=spacy&logoColor=white)](https://spacy.io/)

**MediTriage AI** is a premium, AI-powered health assessment and triage system developed for the **ASEAN AI Hackathon 2026**. It leverages Natural Language Processing (NLP) to analyze user-reported symptoms and provide data-driven medical triage recommendations.

---

## ✨ Features

- 🧠 **AI Symptom Extraction**: Uses `spaCy` (en_core_web_sm) to identify medical entities from free-form text.
- ⚖️ **Risk Assessment Engine**: Classifies severity into *Low, Medium, High,* and *Emergency* based on clinical triggers.
- 💎 **Premium UI/UX**: Built with Next.js featuring Glassmorphism, dark mode, and responsive design.
- 📊 **Explainable Results**: High-confidence scoring and transparent symptom breakdown.
- 🛡️ **Built-in Disclaimers**: Ensuring ethical AI usage through clear medical disclaimers.

---

## 🏗️ Architecture

```mermaid
graph LR
    User([User Input]) --> Frontend[Next.js App]
    Frontend -- REST API --> Backend[FastAPI]
    Backend --> NLP[spaCy Pipeline]
    NLP --> Risk[Risk Classification]
    Risk --> Recs[Recommendation Engine]
    Recs --> Frontend
```

---

## 🚀 Getting Started

### Prerequisites
- Python 3.9+
- Node.js 18+
- npm or yarn

### 1. Backend Setup
```bash
cd backend
pip install -r requirements.txt
python -m spacy download en_core_web_sm
python main.py
```
*The backend will run on `http://localhost:8001`.*

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*The frontend will run on `http://localhost:3000` (or `3001`).*

---

## 🎨 UI Preview
*Check the `artifacts` directory for high-fidelity mockups and system screenshots.*

---

## ⚖️ Disclaimer
This system provides informational guidance only and does not replace professional medical diagnosis. In case of a life-threatening emergency, please contact your local emergency services immediately.

---

## 🏆 ASEAN AI Hackathon 2026
Developed as part of the **Public Health & Telemedicine** track to enhance healthcare resilience through AI.

**Author**: [DYBInh2k5](https://github.com/DYBInh2k5)
