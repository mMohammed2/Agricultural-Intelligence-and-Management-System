from fastapi import FastAPI, HTTPException
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import torch
import joblib
import pandas as pd
import numpy as np

from pathlib import Path
from train import CropNN


# --------------------------------------------------
# Configuration
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent
ARTIFACT_DIR = BASE_DIR / "artifacts"

MODEL_PATH = ARTIFACT_DIR / "crop_model.pth"
SCALER_PATH = ARTIFACT_DIR / "scaler.joblib"
ENCODER_PATH = ARTIFACT_DIR / "encoder.joblib"
FEATURES_PATH = ARTIFACT_DIR / "features.joblib"
CONFIG_PATH = ARTIFACT_DIR / "config.joblib"

DEVICE = torch.device("cpu")

app = FastAPI(
    title="AgriCare ML Service",
    description="Crop Recommendation API using PyTorch",
    version="1.0.0"
)
# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:8082",
        "http://127.0.0.1:8082"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --------------------------------------------------
# Load trained model and artifacts
# --------------------------------------------------

def load_model():

    required_files = [
        MODEL_PATH,
        SCALER_PATH,
        ENCODER_PATH,
        FEATURES_PATH,
        CONFIG_PATH
    ]

    for file in required_files:
        if not file.exists():
            raise FileNotFoundError(
                f"Required model artifact not found: {file}"
            )

    scaler = joblib.load(SCALER_PATH)
    encoder = joblib.load(ENCODER_PATH)
    features = joblib.load(FEATURES_PATH)
    config = joblib.load(CONFIG_PATH)

    model = CropNN(
        input_size=config["input_size"],
        num_classes=config["num_classes"]
    )

    state_dict = torch.load(
        MODEL_PATH,
        map_location=DEVICE,
        weights_only=True
    )

    model.load_state_dict(state_dict)

    model.to(DEVICE)
    model.eval()

    print("Crop recommendation model loaded successfully!")

    return model, scaler, encoder, features


# Load model when the application starts
model, scaler, encoder, features = load_model()


# --------------------------------------------------
# Input feature mapping
# --------------------------------------------------

FEATURE_ALIASES = {
    "n": "nitrogen",
    "nitrogen": "nitrogen",

    "p": "phosphorus",
    "phosphorus": "phosphorus",

    "k": "potassium",
    "potassium": "potassium",

    "temperature": "temperature",
    "humidity": "humidity",

    "ph": "ph",

    "rainfall": "rainfall"
}


# --------------------------------------------------
# Home
# --------------------------------------------------

@app.get("/")
def home():

    return {
        "success": True,
        "service": "AgriCare ML Service",
        "message": "Crop Recommendation API is running"
    }


# --------------------------------------------------
# Health Check
# --------------------------------------------------

@app.get("/health")
def health():

    return {
        "success": True,
        "status": "healthy",
        "model_loaded": model is not None,
        "device": str(DEVICE)
    }


# --------------------------------------------------
# Available Crops
# --------------------------------------------------

@app.get("/crops")
def get_crops():

    crops = encoder.classes_.tolist()

    return {
        "success": True,
        "total_crops": len(crops),
        "crops": crops
    }



# --------------------------------------------------
# Crop Prediction
# --------------------------------------------------

@app.post("/crop")
def predict_crop(data: dict):

    try:
        # Normalize feature aliases
        normalized_data = {}

        for key, value in data.items():

            normalized_key = FEATURE_ALIASES.get(
                key.strip().lower()
            )

            if normalized_key:
                normalized_data[normalized_key] = value

        # Validate required features
        input_values = {}

        for feature in features:

            normalized_feature = FEATURE_ALIASES.get(
                feature.strip().lower()
            )

            if normalized_feature not in normalized_data:
                raise HTTPException(
                    status_code=400,
                    detail=f"Missing required feature: {feature}"
                )

            try:
                value = float(
                    normalized_data[normalized_feature]
                )

            except (TypeError, ValueError):
                raise HTTPException(
                    status_code=400,
                    detail=f"{feature} must be numeric."
                )

            if not np.isfinite(value):
                raise HTTPException(
                    status_code=400,
                    detail=f"{feature} must be finite."
                )

            input_values[feature] = value

        # Create DataFrame
        input_df = pd.DataFrame(
            [[input_values[f] for f in features]],
            columns=features
        )

        # Scale input
        scaled_input = scaler.transform(input_df)

        # Convert to tensor
        input_tensor = torch.tensor(
            scaled_input,
            dtype=torch.float32,
            device=DEVICE
        )

        # Model prediction
        with torch.inference_mode():

            outputs = model(input_tensor)

            probabilities = torch.softmax(
                outputs,
                dim=1
            )

            confidence, predicted_class = torch.max(
                probabilities,
                dim=1
            )

        # Decode crop
        crop_name = encoder.inverse_transform(
            [predicted_class.item()]
        )[0]

        confidence_score = round(
            confidence.item() * 100,
            2
        )

        # Return only crop and confidence
        return {
            "crop": crop_name,
            "confidence": confidence_score
        }

    except HTTPException:
        raise

    except Exception:

        raise HTTPException(
            status_code=500,
            detail="An error occurred during prediction."
        )


# --------------------------------------------------
# Run Application
# --------------------------------------------------

if __name__ == "__main__":

    import uvicorn

    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8082
    )
