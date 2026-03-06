SYMPTOMS_MAP = {
    "fever": ["high temperature", "fever", "feverish", "hot"],
    "cough": ["cough", "coughing", "dry cough", "wet cough"],
    "headache": ["headache", "head ache", "migraine", "pain in head"],
    "sore_throat": ["sore throat", "throat pain", "painful swallowing"],
    "fatigue": ["tired", "fatigue", "exhausted", "weak"],
    "shortness_of_breath": ["shortness of breath", "difficulty breathing", "breathless"],
    "chest_pain": ["chest pain", "pain in chest", "tightness in chest"],
    "nausea": ["nausea", "vomiting", "sick to stomach"],
    "loss_of_taste": ["loss of taste", "cannot taste", "lost taste"],
    "loss_of_smell": ["loss of smell", "cannot smell", "lost smell"]
}

RISK_LEVELS = {
    "EMERGENCY": {
        "level": "Emergency",
        "score": 1.0,
        "recommendation": "Go to the Emergency Room immediately or call emergency services!",
        "triggers": ["chest_pain", "shortness_of_breath"]
    },
    "HIGH": {
        "level": "High",
        "score": 0.75,
        "recommendation": "Consult a doctor immediately. Monitor your oxygen levels and temperature closely.",
        "triggers_count": 4
    },
    "MEDIUM": {
        "level": "Medium",
        "score": 0.5,
        "recommendation": "Schedule a virtual consultation with a healthcare provider within 24 hours. Rest and hydrate.",
        "triggers_count": 2
    },
    "LOW": {
        "level": "Low",
        "score": 0.2,
        "recommendation": "Monitor your symptoms at home. Rest, drink plenty of fluids, and take over-the-counter medication if needed.",
        "triggers_count": 0
    }
}
