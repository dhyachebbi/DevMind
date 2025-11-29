from flask import current_app
from pymongo import MongoClient

class DBService:
    def __init__(self):
        self.client = None
        self.db = None

    def init_app(self, app):
        uri = app.config.get('MONGO_URI')
        self.client = MongoClient(uri)
        self.db = self.client['devmind']  # اسم القاعدة مباشرة

        print(f"Connected to MongoDB: {self.db.name}")

    def get_collection(self, collection_name):
        if self.db is not None:
            return self.db[collection_name]
        return None

db_service = DBService()
