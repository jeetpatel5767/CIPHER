from sklearn.ensemble import IsolationForest
import numpy as np

# Initialize model
model = IsolationForest(contamination=0.2, random_state=42)


def extract_features(group_logs):
    """
    Convert logs → numeric features
    """
    total_bytes = sum(log.bytes_sent for log in group_logs)
    count = len(group_logs)

    return [total_bytes, count]


def train_and_detect(group_list):
    """
    group_list = list of grouped logs
    """

    feature_list = []

    for group in group_list:
        features = extract_features(group)
        feature_list.append(features)

    X = np.array(feature_list)

    # Train model
    model.fit(X)

    # Predict (-1 = anomaly, 1 = normal)
    predictions = model.predict(X)

    return predictions