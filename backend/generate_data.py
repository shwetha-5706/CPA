import pandas as pd
import numpy as np
import os

def generate_mock_data(num_records=1000):
    np.random.seed(42)
    
    # Generate random data around specific Indian city hotspots
    # Hotspot 1: Lat 28.6139, Lng 77.2090  (New Delhi)
    # Hotspot 2: Lat 19.0760, Lng 72.8777  (Mumbai)
    # Hotspot 3: Lat 12.9716, Lng 77.5946  (Bengaluru)
    # Hotspot 4: Lat 17.3850, Lng 78.4867  (Hyderabad)
    # Hotspot 5: Lat 22.5726, Lng 88.3639  (Kolkata)
    
    hotspots = [
        (28.6139, 77.2090),   # New Delhi
        (19.0760, 72.8777),   # Mumbai
        (12.9716, 77.5946),   # Bengaluru
        (17.3850, 78.4867),   # Hyderabad
        (22.5726, 88.3639),   # Kolkata
    ]
    
    data = []
    
    for _ in range(num_records):
        # Choose a random hotspot with some noise
        hotspot = hotspots[np.random.choice(len(hotspots))]
        lat = hotspot[0] + np.random.normal(0, 0.05)
        lng = hotspot[1] + np.random.normal(0, 0.05)
        
        # Features
        transaction_freq = np.random.randint(1, 50)
        time_interval = np.random.randint(1, 24) # Hours since last transaction
        amount = np.random.uniform(10, 5000)
        
        # Risk score (Target variable based on features)
        # Higher freq, lower interval, higher amount -> higher risk
        risk_score = min(100, (transaction_freq * 1.5) + (24 / time_interval) * 2 + (amount / 100))
        # Binary target: 1 = High Risk, 0 = Low Risk
        is_risky = 1 if risk_score > 60 else 0
        
        data.append({
            'latitude': lat,
            'longitude': lng,
            'transaction_freq': transaction_freq,
            'time_interval_hrs': time_interval,
            'transaction_amount': amount,
            'is_risky': is_risky
        })
        
    df = pd.DataFrame(data)
    
    os.makedirs('data', exist_ok=True)
    df.to_csv('data/cybercrime_data.csv', index=False)
    print(f"Generated {num_records} mock records and saved to data/cybercrime_data.csv")
    return df

if __name__ == "__main__":
    generate_mock_data()
