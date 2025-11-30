"""
Recommendation Service using trained KNN model
Provides personalized exercise difficulty recommendations
"""
import joblib
import pandas as pd
import numpy as np
from pathlib import Path
import os

class RecommendationService:
    def __init__(self):
        self.model = None
        self.model_path = os.path.join(os.path.dirname(__file__), '..', '..', 'ml_model', 'devmind_trained.joblib')
        self.load_model()
    
    def load_model(self):
        """Load the trained KNN model"""
        try:
            if os.path.exists(self.model_path):
                self.model = joblib.load(self.model_path)
                print(f"✓ KNN model loaded from {self.model_path}")
            else:
                print(f"⚠ Model not found at {self.model_path}")
                print("  Please train the model first by running: python backend/ml_model/train_model.py")
        except Exception as e:
            print(f"✗ Error loading model: {e}")
            self.model = None
    
    def predict_difficulty(self, user_data):
        """
        Predict recommended difficulty level for a student
        
        Args:
            user_data (dict): {
                'subject': str (e.g., 'python', 'java'),
                'exercise_id': str,
                'score': float (0-100),
                'time_spent_sec': int,
                'attempts': int
            }
        
        Returns:
            int: Recommended difficulty (1=Easy, 2=Medium, 3=Hard)
        """
        if self.model is None:
            # Fallback: simple rule-based recommendation
            return self._fallback_recommendation(user_data)
        
        try:
            # Calculate derived features (same as training)
            score = user_data.get('score', 50)
            time_spent = user_data.get('time_spent_sec', 30)
            attempts = user_data.get('attempts', 1)
            
            efficiency = score / max(time_spent, 1)
            speed = time_spent / (score + 1)
            performance = score / max(attempts, 1)
            density = time_spent / max(attempts, 1)
            
            # Create DataFrame with all features
            X = pd.DataFrame([{
                'subject': user_data.get('subject', 'python'),
                'exercise_id': user_data.get('exercise_id', 'ex_001'),
                'score': score,
                'time_spent_sec': time_spent,
                'attempts': attempts,
                'efficiency': efficiency,
                'speed': speed,
                'performance': performance,
                'density': density
            }])
            
            # Predict using the KNN model
            prediction = self.model.predict(X)
            predicted_level = int(prediction[0])
            
            # --- HYBRID LOGIC (Model + Common Sense) ---
            # We trust the model, but add a safety net for perfect scores.
            
            # Rule: If score is perfect (100) or near perfect (>90), 
            # never recommend Beginner (1) regardless of what the model thinks (e.g. if slow).
            if score >= 90 and predicted_level == 1:
                predicted_level = 2

            return predicted_level
        
        except Exception as e:
            print(f"Error during prediction: {e}")
            return self._fallback_recommendation(user_data)
    
    def _fallback_recommendation(self, user_data):
        """Simple rule-based fallback when model is unavailable"""
        score = user_data.get('score', 50)
        
        if score >= 80:
            return 3  # Hard
        elif score >= 50:
            return 2  # Medium
        else:
            return 1  # Easy
    
    def get_recommendation_explanation(self, difficulty):
        """Get human-readable explanation for difficulty level"""
        explanations = {
            1: "D'après vos résultats, nous vous recommandons de commencer par des exercices plus simples pour gagner en confiance.",
            2: "Bon travail ! Les exercices de niveau intermédiaire vous conviendront parfaitement.",
            3: "Excellent ! Vous êtes prêt pour des exercices avancés afin de repousser vos limites."
        }
        return explanations.get(difficulty, "Continuez à pratiquer pour améliorer vos compétences.")

# Singleton instance
recommendation_service = RecommendationService()
