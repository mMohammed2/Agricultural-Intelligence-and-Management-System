import torch
import torch.nn as nn
import joblib
import pandas as pd
from pathlib import Path

# Project paths
BASE_DIR = Path(__file__).resolve().parent
ARTIFACT_DIR = BASE_DIR / "artifacts"

# Define the same model architecture used during training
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

# Initialize and load trained model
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

# Sample input values in the correct feature order
sample = {
    "N": 90,
    "P": 42,
    "K": 43,
    "temperature": 25.5,
    "humidity": 80.0,
    "ph": 6.5,
    "rainfall": 200.0
}

# Convert input to DataFrame with training feature order
input_df = pd.DataFrame([sample])[features]

# Apply the same scaling used during training
scaled_input = scaler.transform(input_df)

# Convert to PyTorch tensor
input_tensor = torch.tensor(
    scaled_input,
    dtype=torch.float32
)

# Predict crop
with torch.no_grad():
    outputs = model(input_tensor)
    probabilities = torch.softmax(outputs, dim=1)
    predicted_class = outputs.argmax(dim=1).item()

crop_name = encoder.inverse_transform([predicted_class])[0]
confidence = probabilities[0, predicted_class].item() * 100

print("Crop Recommendation:", crop_name)
print(f"Model confidence: {confidence:.2f}%")
