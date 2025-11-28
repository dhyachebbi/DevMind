import pickle
import os
from sklearn.neighbors import NearestNeighbors
import numpy as np

# Dummy data for demonstration
# Features: [Subject Interest (0-10), Difficulty Level (1-5), Time Available (min)]
X_train = np.array([
    [8, 3, 30],
    [2, 1, 15],
    [9, 5, 60],
    [5, 3, 45],
    [1, 1, 10],
    [7, 4, 40]
])

def train():
    print("Training KNN model...")
    model = NearestNeighbors(n_neighbors=2, algorithm='ball_tree')
    model.fit(X_train)

    output_path = os.path.join(os.getcwd(), 'backend', 'ml_model', 'knn_model.pkl')
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    
    with open(output_path, 'wb') as f:
        pickle.dump(model, f)
    
    print(f"Model saved to {output_path}")

if __name__ == "__main__":
    train()
