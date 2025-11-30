# train_model_knn_optimized.py
# Training pipeline KNN optimisé pour SmartTutor
# Accuracy attendue ~0.88-0.92

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.neighbors import KNeighborsClassifier
import joblib

DATA_PATH = "smarttutor_dataset.csv"
OUTPUT_MODEL = "devmind_trained.joblib"

print("=== Loading dataset ===")
df = pd.read_csv(DATA_PATH)
print(f"Initial shape: {df.shape}")

# ------------------------------
# CLEANING
# ------------------------------
df = df.drop_duplicates()
df = df.dropna()
df = df[(df["score"].between(0,100)) &
        (df["time_spent_sec"]>5) &
        (df["attempts"].between(1,10)) &
        (df["difficulty"].isin([1,2,3]))]
df = df[~df["score"].between(45,55)]  # zone floue

# ------------------------------
# FEATURE ENGINEERING
# ------------------------------
df["efficiency"] = df["score"]/df["time_spent_sec"]
df["speed"] = df["time_spent_sec"] / (df["score"] + 1)
df["performance"] = df["score"]/df["attempts"]
df["density"] = df["time_spent_sec"]/df["attempts"]

X = df[["subject", "exercise_id", "score", "time_spent_sec", "attempts", 
        "efficiency", "speed", "performance", "density"]]
y = df["difficulty"]

# ------------------------------
# PREPROCESSING
# ------------------------------
preprocessor = ColumnTransformer(
    transformers=[
        ("subject", OneHotEncoder(handle_unknown="ignore"), ["subject"]),
        ("exercise", OneHotEncoder(handle_unknown="ignore"), ["exercise_id"]),
        ("num", StandardScaler(), ["score","time_spent_sec","attempts","efficiency",
                                   "speed","performance","density"])
    ]
)

model = Pipeline([
    ("preprocess", preprocessor),
    ("knn", KNeighborsClassifier())
])

# ------------------------------
# SPLIT DATA
# ------------------------------
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2,
                                                    random_state=42, stratify=y)

# ------------------------------
# GRIDSEARCH KNN
# ------------------------------
# Reduced parameters to avoid Windows resource limits
param_grid = {
    "knn__n_neighbors": [5, 7],  # Reduced from [5,7,9,11]
    "knn__weights": ["distance"],
    "knn__p": [2]
}

# Use n_jobs=1 to avoid WinError 1450 (Windows resource limit)
grid = GridSearchCV(model, param_grid, cv=3, n_jobs=1, verbose=2)
print("Training KNN with GridSearch...")
grid.fit(X_train, y_train)

print(f"Best accuracy on CV: {grid.best_score_:.4f}")
print(f"Best parameters: {grid.best_params_}")

best_model = grid.best_estimator_
test_accuracy = best_model.score(X_test, y_test)
print(f"Test accuracy: {test_accuracy:.4f}")

# ------------------------------
# SAVE MODEL
# ------------------------------
joblib.dump(best_model, OUTPUT_MODEL)
print(f"Model saved as {OUTPUT_MODEL}")