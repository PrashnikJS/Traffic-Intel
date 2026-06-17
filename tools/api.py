from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import joblib
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import random
import os
import requests

app = FastAPI(title="Traffic Intel API")

# Enable CORS for React UI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MODEL_PATH = r"D:\Flipkart gridlock\Round 2\.tmp\traffic_severity_model.pkl"
try:
    model = joblib.load(MODEL_PATH)
    print("ML Model loaded successfully.")
except Exception as e:
    print(f"Warning: Could not load ML model. Error: {e}")
    model = None

BANGALORE_LAT = 12.9716
BANGALORE_LNG = 77.5946

def fetch_osrm_route(start_lat, start_lon, end_lat, end_lon):
    url = f"http://router.project-osrm.org/route/v1/driving/{start_lon},{start_lat};{end_lon},{end_lat}?overview=full&geometries=geojson"
    try:
        r = requests.get(url, timeout=5)
        if r.status_code == 200:
            data = r.json()
            if data.get("code") == "Ok" and len(data["routes"]) > 0:
                coords = data["routes"][0]["geometry"]["coordinates"]
                return [{"lat": c[1], "lng": c[0]} for c in coords]
    except Exception as e:
        print("OSRM error:", e)
    return []

def generate_id():
    return "INC-" + "".join(random.choices("ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", k=9))

def build_features(start_datetime: datetime):
    hour = start_datetime.hour
    day_of_week = start_datetime.weekday()
    is_weekend = 1 if day_of_week >= 5 else 0
    is_rush_hour = 1 if (8 <= hour <= 11) or (17 <= hour <= 20) else 0
    return hour, day_of_week, is_weekend, is_rush_hour

@app.get("/api/incidents")
def get_incidents():
    """Generates random events, runs them through the ML model, and returns actionable UI payload."""
    count = 15
    incidents = []
    
    # Generate random events
    events_data = []
    for _ in range(count):
        lat = BANGALORE_LAT + (random.random() - 0.5) * 0.1
        lon = BANGALORE_LNG + (random.random() - 0.5) * 0.1
        
        event_type = random.choice(['unplanned', 'planned'])
        event_cause = random.choice(['vehicle_breakdown', 'construction', 'pot_holes', 'public_event', 'accident'])
        corridor = random.choice(['Outer Ring Road', 'Hosur Road', 'Tumkur Road', 'Bellary Road', 'Old Madras Road'])
        requires_road_closure = random.choice([True, False])
        
        # Random time in the last 24 hours
        dt = datetime.now() - timedelta(hours=random.randint(0, 24), minutes=random.randint(0, 60))
        hour, day_of_week, is_weekend, is_rush_hour = build_features(dt)
        
        events_data.append({
            'latitude': lat,
            'longitude': lon,
            'hour': hour,
            'day_of_week': day_of_week,
            'is_weekend': is_weekend,
            'is_rush_hour': is_rush_hour,
            'event_type': event_type,
            'event_cause': event_cause,
            'corridor': corridor,
            'requires_road_closure': requires_road_closure,
            # For UI
            '_id': generate_id(),
            '_timestamp': dt.isoformat()
        })
        
    df = pd.DataFrame(events_data)
    
    # Prepare features for ML Model
    ml_features = df.drop(columns=['_id', '_timestamp'])
    
    # Run Prediction
    if model:
        predictions = model.predict(ml_features)
    else:
        # Fallback if model fails to load
        predictions = ['Medium'] * count

    # Build the final UI Output Shape based on Gemini Protocol
    for i, row in df.iterrows():
        severity = predictions[i]
        
        # Calculate heuristics based on ML severity
        if severity == 'High':
            impact_radius = 1500
            manpower = random.randint(4, 8)
            barricades = True
            signal_modifications = "Extend Green Light 30s"
            diversion_active = True
            time_saved = random.randint(15, 30)
        elif severity == 'Medium':
            impact_radius = 800
            manpower = random.randint(2, 4)
            barricades = True
            signal_modifications = "Standard / Sync"
            diversion_active = False
            time_saved = 0
        else:
            severity = 'Low' # Sanitize
            impact_radius = 300
            manpower = 1
            barricades = False
            signal_modifications = "Standard"
            diversion_active = False
            time_saved = 0
            
        if diversion_active:
            # Generate a random destination ~2km away for the alternate route
            dest_lat = row['latitude'] + (random.random() - 0.5) * 0.04
            dest_lng = row['longitude'] + (random.random() - 0.5) * 0.04
            waypoints = fetch_osrm_route(row['latitude'], row['longitude'], dest_lat, dest_lng)
        else:
            waypoints = []

        incidents.append({
            "id": row['_id'],
            "type": row['event_type'],
            "cause": row['event_cause'],
            "location": {"lat": row['latitude'], "lng": row['longitude']},
            "address": f"{row['corridor']}, Sector {random.randint(1, 99)}",
            "timestamp": row['_timestamp'],
            "status": "Active" if random.random() > 0.2 else "Resolved",
            "severity": severity,
            "impactRadius": impact_radius,
            "recommendedMeasures": {
                "manpower": manpower,
                "barricades": barricades,
                "policeZones": [f"Zone {random.randint(1, 10)}"],
                "signalModifications": signal_modifications
            },
            "diversionPlan": {
                "active": diversion_active,
                "waypoints": waypoints,
                "estimatedTimeSaved": time_saved
            }
        })

    return incidents

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("api:app", host="0.0.0.0", port=8000, reload=True)
