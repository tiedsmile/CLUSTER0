from pymongo import MongoClient
import os

client = MongoClient(os.getenv("MONGO_URI"))
db = client["studybuddy"]
users = db["users"]
schedules = db["schedules"]