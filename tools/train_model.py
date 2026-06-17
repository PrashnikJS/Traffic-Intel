import pandas as pd
import numpy as np
import json
import joblib
from sklearn.model_selection import train_test_split, cross_val_score, GridSearchCV
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, f1_score, confusion_matrix

def train_and_evaluate(data_path: str, model_save_path: str, report_save_path: str):
    print("Loading processed data...")
    df = pd.read_csv(data_path)
    
    # Separate Features and Target
    X = df.drop(columns=['Traffic_Impact_Severity'])
    y = df['Traffic_Impact_Severity']
    
    # Identify column types
    numeric_features = ['latitude', 'longitude', 'hour', 'day_of_week', 'is_weekend', 'is_rush_hour']
    categorical_features = ['event_type', 'event_cause', 'corridor', 'requires_road_closure']
    
    # Preprocessing Pipeline
    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numeric_features),
            ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_features)
        ]
    )
    
    # We will use RandomForestClassifier as the primary robust model for this phase
    print("Initializing RandomForest Model Pipeline...")
    pipeline = Pipeline(steps=[
        ('preprocessor', preprocessor),
        ('classifier', RandomForestClassifier(random_state=42, class_weight='balanced'))
    ])
    
    # Split Data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    # Hyperparameter Tuning
    print("Performing Hyperparameter Tuning...")
    param_grid = {
        'classifier__n_estimators': [100, 200],
        'classifier__max_depth': [None, 10, 20],
        'classifier__min_samples_split': [2, 5]
    }
    
    grid_search = GridSearchCV(pipeline, param_grid, cv=3, scoring='f1_macro', n_jobs=-1, verbose=1)
    grid_search.fit(X_train, y_train)
    
    best_model = grid_search.best_estimator_
    print(f"Best params: {grid_search.best_params_}")
    
    # Evaluation
    print("Evaluating Model on Test Set...")
    y_pred = best_model.predict(X_test)
    
    report = classification_report(y_test, y_pred, output_dict=True)
    f1_macro = f1_score(y_test, y_pred, average='macro')
    cm = confusion_matrix(y_test, y_pred).tolist()
    
    # Extract Feature Importance
    print("Extracting Feature Importance...")
    try:
        classifier = best_model.named_steps['classifier']
        feature_names = numeric_features + list(best_model.named_steps['preprocessor'].named_transformers_['cat'].get_feature_names_out(categorical_features))
        importances = classifier.feature_importances_
        feature_importance_dict = {name: float(imp) for name, imp in zip(feature_names, importances)}
        # Sort and take top 10
        sorted_fi = dict(sorted(feature_importance_dict.items(), key=lambda item: item[1], reverse=True)[:10])
    except Exception as e:
        sorted_fi = {"error": str(e)}
        
    # Save results
    results = {
        "best_params": grid_search.best_params_,
        "f1_macro": f1_macro,
        "classification_report": report,
        "confusion_matrix": cm,
        "top_10_features": sorted_fi
    }
    
    with open(report_save_path, 'w') as f:
        json.dump(results, f, indent=4)
        
    joblib.dump(best_model, model_save_path)
    
    print(f"Model saved to {model_save_path}")
    print(f"Report saved to {report_save_path}")

if __name__ == "__main__":
    DATA_PATH = r"D:\Flipkart gridlock\Round 2\.tmp\processed_data.csv"
    MODEL_PATH = r"D:\Flipkart gridlock\Round 2\.tmp\traffic_severity_model.pkl"
    REPORT_PATH = r"D:\Flipkart gridlock\Round 2\.tmp\model_report.json"
    
    train_and_evaluate(DATA_PATH, MODEL_PATH, REPORT_PATH)
