import os
from flask import current_app

class AIService:
    def __init__(self):
        self.model = None
        self.model_path = os.path.join(os.getcwd(), 'backend', 'ml_model', 'knn_model.pkl')

    def load_model(self):
        print("Mock AI Service: Model loading skipped due to missing dependencies.")

    def get_recommendations(self, user_features, n_neighbors=5):
        print("Mock AI Service: Returning dummy recommendations.")
        return [0, 1, 2]

ai_service = AIService()
