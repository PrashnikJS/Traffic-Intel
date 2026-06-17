import pandas as pd
import numpy as np

def run_feature_engineering(input_path: str, output_path: str):
    print("Loading data...")
    df = pd.read_csv(input_path)

    print("Initial shape:", df.shape)

    # 1. Temporal Features
    print("Extracting Temporal Features...")
    df['start_datetime'] = pd.to_datetime(df['start_datetime'], errors='coerce')
    df = df.dropna(subset=['start_datetime'])
    
    df['hour'] = df['start_datetime'].dt.hour
    df['day_of_week'] = df['start_datetime'].dt.dayofweek
    df['is_weekend'] = df['day_of_week'].isin([5, 6]).astype(int)
    
    # Define rush hours: 8-11 AM and 5-8 PM (17-20)
    df['is_rush_hour'] = df['hour'].apply(lambda x: 1 if (8 <= x <= 10) or (17 <= x <= 19) else 0)

    # 2. Target Creation: Traffic_Impact_Severity
    # Proxy target based on priority and closure requirement
    print("Creating Target Proxy...")
    def determine_severity(row):
        if row['priority'] == 'High':
            return 2  # High Impact
        elif row['requires_road_closure'] == True:
            return 1  # Medium Impact
        else:
            return 0  # Low Impact

    df['Traffic_Impact_Severity'] = df.apply(determine_severity, axis=1)

    # 3. Spatial & Categorical Features
    print("Processing Categorical Features...")
    # Fill missing corridors and causes
    df['corridor'] = df['corridor'].fillna('Unknown')
    df['event_cause'] = df['event_cause'].fillna('Unknown')
    df['event_type'] = df['event_type'].fillna('Unknown')
    
    # We will keep these categorical features for the model:
    features_to_keep = [
        'latitude', 'longitude', 
        'event_type', 'event_cause', 'corridor', 'requires_road_closure',
        'hour', 'day_of_week', 'is_weekend', 'is_rush_hour',
        'Traffic_Impact_Severity'
    ]
    
    # Drop rows without coordinates
    df = df.dropna(subset=['latitude', 'longitude'])

    # Select final dataset
    df_processed = df[features_to_keep].copy()
    
    # Save the dataset
    df_processed.to_csv(output_path, index=False)
    print(f"Processed data saved to {output_path} with shape {df_processed.shape}")
    print("\nFeature Distributions:")
    print(df_processed['Traffic_Impact_Severity'].value_counts())

if __name__ == "__main__":
    IN_FILE = r"D:\Flipkart gridlock\Round 2\Astram event data_anonymized - Astram event data_anonymizedb40ac87.csv"
    OUT_FILE = r"D:\Flipkart gridlock\Round 2\.tmp\processed_data.csv"
    run_feature_engineering(IN_FILE, OUT_FILE)
