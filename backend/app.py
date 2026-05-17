from flask import Flask, request, jsonify
from flask_cors import CORS
from model import CybercrimePredictor
import pandas as pd
import os
from generate_data import generate_mock_data

app = Flask(__name__)
CORS(app)

predictor = None


def initialize_model():
    global predictor
    predictor = CybercrimePredictor()

    # Ensure folders exist
    os.makedirs('data', exist_ok=True)
    os.makedirs('models', exist_ok=True)

    # Generate dataset if missing
    if not os.path.exists('data/cybercrime_data.csv'):
        print("Data not found. Generating mock data...")
        generate_mock_data(1000)

    # Train or load model
    if not os.path.exists('models/rf_model.pkl'):
        print("Model not found. Training new model...")
        predictor.train('data/cybercrime_data.csv')
    else:
        print("Loading existing model...")
        predictor.load_model('models/rf_model.pkl')


# Run once at startup
initialize_model()


# ------------------ ROUTES ------------------ #

@app.route('/', methods=['GET'])
def home():
    return jsonify({
        "message": "Cybercrime Prediction API is running 🚀",
        "routes": [
            "/health",
            "/predict (POST)",
            "/heatmap-data",
            "/stats"
        ]
    })


@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        "status": "healthy",
        "model_loaded": predictor is not None
    })


@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "No input data provided"}), 400

        features = [
            float(data['latitude']),
            float(data['longitude']),
            int(data['transaction_freq']),
            float(data['time_interval_hrs']),
            float(data['transaction_amount'])
        ]

        result = predictor.predict(features)
        return jsonify(result)

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route('/heatmap-data', methods=['GET'])
def get_heatmap_data():
    try:
        df = pd.read_csv('data/cybercrime_data.csv')
        risky_data = df[df['is_risky'] == 1]

        result = risky_data[['latitude', 'longitude']].to_dict(orient='records')
        return jsonify(result)

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route('/stats', methods=['GET'])
def get_stats():
    try:
        df = pd.read_csv('data/cybercrime_data.csv')

        total = len(df)
        risky = len(df[df['is_risky'] == 1])
        avg_amount = df['transaction_amount'].mean()

        return jsonify({
            "total_records": total,
            "high_risk_cases": risky,
            "average_transaction": round(avg_amount, 2),
            "risk_percentage": round((risky / total) * 100, 2) if total > 0 else 0
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ------------------ RUN ------------------ #

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)