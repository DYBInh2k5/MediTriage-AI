import spacy
from typing import List, Dict
from symptom_data import SYMPTOMS_MAP, RISK_LEVELS

# Load spaCy model
try:
    nlp = spacy.load("en_core_web_sm")
except:
    # Fallback if model not downloaded yet
    from spacy.lang.en import English
    nlp = English()

def extract_symptoms(text: str) -> List[str]:
    text = text.lower()
    found_symptoms = []
    
    for symptom_id, keywords in SYMPTOMS_MAP.items():
        for keyword in keywords:
            if keyword in text:
                found_symptoms.append(symptom_id)
                break # Only add Each symptom once
                
    return found_symptoms

def assess_risk(symptoms: List[str]) -> Dict:
    # Logic for assessment
    # 1. Check for Emergency triggers
    emergency_triggers = RISK_LEVELS["EMERGENCY"]["triggers"]
    for s in symptoms:
        if s in emergency_triggers:
            return RISK_LEVELS["EMERGENCY"]
            
    # 2. Score based on count
    count = len(symptoms)
    if count >= RISK_LEVELS["HIGH"]["triggers_count"]:
        return RISK_LEVELS["HIGH"]
    elif count >= RISK_LEVELS["MEDIUM"]["triggers_count"]:
        return RISK_LEVELS["MEDIUM"]
    else:
        return RISK_LEVELS["LOW"]

def process_triage(user_input: str) -> Dict:
    symptoms = extract_symptoms(user_input)
    risk = assess_risk(symptoms)
    
    return {
        "user_input": user_input,
        "extracted_symptoms": symptoms,
        "assessment": risk,
        "disclaimer": "This system provides informational guidance only and does not replace professional medical diagnosis."
    }
