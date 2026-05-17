import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score
import pickle
import os

class CybercrimePredictor:
    def __init__(self):
        self.model = RandomForestClassifier(n_estimators=100, random_state=42)
        self.is_trained = False
        
    def train(self, data_path='data/cybercrime_data.csv'):
        if not os.path.exists(data_path):
            print(f"Data file {data_path} not found. Please run generate_data.py first.")
            return False
            
        df = pd.read_csv(data_path)
        
        # Features and target
        X = df[['latitude', 'longitude', 'transaction_freq', 'time_interval_hrs', 'transaction_amount']]
        y = df['is_risky']
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        
        # Train model
        self.model.fit(X_train, y_train)
        
        # Evaluate
        predictions = self.model.predict(X_test)
        accuracy = accuracy_score(y_test, predictions)
        print(f"Model trained successfully. Accuracy: {accuracy * 100:.2f}%")
        
        self.is_trained = True
        
        # Save model
        os.makedirs('models', exist_ok=True)
        with open('models/rf_model.pkl', 'wb') as f:
            pickle.dump(self.model, f)
            
        return accuracy
        
    def load_model(self, model_path='models/rf_model.pkl'):
        if os.path.exists(model_path):
            with open(model_path, 'rb') as f:
                self.model = pickle.load(f)
            self.is_trained = True
            return True
        return False
        
    def predict(self, features):
        """
        features is a list or array of [latitude, longitude, transaction_freq, time_interval_hrs, transaction_amount]
        """
        if not self.is_trained:
            if not self.load_model():
                raise Exception("Model is not trained. Please train the model first.")
                
        # Reshape for single prediction if a 1D list is passed
        import numpy as np
        features_array = np.array(features).reshape(1, -1)
        
        prediction = self.model.predict(features_array)[0]
        probabilities = self.model.predict_proba(features_array)[0]
        
        return {
            "prediction": int(prediction),
            "confidence": float(probabilities[int(prediction)] * 100),
            "risk_level": "High" if prediction == 1 else "Low"
        }

# If run directly, train the model
if __name__ == "__main__":
    predictor = CybercrimePredictor()
    predictor.train()
