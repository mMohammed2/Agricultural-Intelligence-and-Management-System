
import pandas as pd
import torch
import torch.nn as nn
import joblib

from pathlib import Path
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report

BASE_DIR = Path(__file__).resolve().parent
ARTIFACT_DIR = BASE_DIR / "artifacts"
DATA_PATH = BASE_DIR / "Crop_recommendation.csv"


# Same architecture used during training
class CropNN(nn.Module):
    def __init__(self, input_size, num_classes):
        super().__init__()
        self.network = nn.Sequential(
            nn.Linear(input_size, 16),
            nn.ReLU(),
            nn.Linear(16, 32),
            nn.ReLU(),
            nn.Linear(32, num_classes)
        )

    def forward(self, x):
        return self.network(x)


# Load saved artifacts
scaler = joblib.load(ARTIFACT_DIR / "scaler.joblib")
encoder = joblib.load(ARTIFACT_DIR / "encoder.joblib")
features = joblib.load(ARTIFACT_DIR / "features.joblib")
config = joblib.load(ARTIFACT_DIR / "config.joblib")

model = CropNN(
    config["input_size"],
    config["num_classes"]
)

model.load_state_dict(
    torch.load(
        ARTIFACT_DIR / "crop_model.pth",
        map_location="cpu",
        weights_only=True
    )
)

model.eval()


def predict_crop(values):
    # Preserve the feature order used during training
    data = pd.DataFrame([values], columns=features)
    scaled_data = scaler.transform(data)

    tensor = torch.tensor(
        scaled_data,
        dtype=torch.float32
    )

    with torch.no_grad():
        outputs = model(tensor)
        probabilities = torch.softmax(outputs, dim=1)[0]

    top_k = min(3, len(encoder.classes_))
    scores, indices = torch.topk(probabilities, top_k)

    print("\n--- Crop Prediction Results ---")

    for rank, (score, index) in enumerate(
        zip(scores.tolist(), indices.tolist()), start=1
    ):
        crop = encoder.inverse_transform([index])[0]
        print(
            f"{rank}. {crop}: {score * 100:.2f}% model score"
        )


def evaluate_known_data():
    # Recreate the same held-out test split as train.py
    df = pd.read_csv(DATA_PATH)

    X = df[features]
    y = df["label"]

    _, X_test, _, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42,
        stratify=y
    )

    X_test_scaled = scaler.transform(X_test)
    X_tensor = torch.tensor(
        X_test_scaled,
        dtype=torch.float32
    )

    y_true = encoder.transform(y_test)

    with torch.no_grad():
        outputs = model(X_tensor)
        y_pred = outputs.argmax(dim=1).numpy()

    accuracy = accuracy_score(y_true, y_pred)

    print(f"\nHeld-out test accuracy: {accuracy * 100:.2f}%")
    print("\nClassification report:")

    print(
        classification_report(
            y_true,
            y_pred,
            labels=list(range(len(encoder.classes_))),
            target_names=encoder.classes_,
            zero_division=0
        )
    )


def main():
    while True:
        print("\n===== Crop Model Tester =====")
        print("1. Predict using my own data")
        print("2. Evaluate against known test data")
        print("3. Exit")

        choice = input("\nChoose an option: ").strip()

        if choice == "1":
            values = {}

            print("\nEnter values for the following features:")

            for feature in features:
                while True:
                    try:
                        values[feature] = float(
                            input(f"{feature}: ")
                        )
                        break
                    except ValueError:
                        print("Please enter a valid number.")

            predict_crop(values)

        elif choice == "2":
            evaluate_known_data()

        elif choice == "3":
            print("Testing finished.")
            break

        else:
            print("Invalid choice. Please select 1, 2, or 3.")


if __name__ == "__main__":
    main()
