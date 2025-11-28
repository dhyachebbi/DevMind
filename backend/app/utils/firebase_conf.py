import firebase_admin
from firebase_admin import credentials
from flask import current_app
import os

def initialize_firebase():
    try:
        cred_path = current_app.config.get('FIREBASE_CREDENTIALS')
        if not os.path.exists(cred_path):
             print(f"Warning: Firebase credentials file not found at {cred_path}")
             return

        cred = credentials.Certificate(cred_path)
        firebase_admin.initialize_app(cred)
        print("Firebase Admin SDK initialized successfully.")
    except ValueError:
        print("Firebase app already initialized.")
    except Exception as e:
        print(f"Error initializing Firebase: {e}")
