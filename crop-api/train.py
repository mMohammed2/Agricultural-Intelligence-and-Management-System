import pandas as pd
import torch
import torch.nn as nn
import joblib

from pathlib import Path
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from torch.utils.data import DataLoader, TensorDataset

BASE_DIR = Path(__file__).resolve().parent
DATA_PATH = BASE_DIR / "Crop_recommendation.csv"
ARTIFACT_DIR = BASE_DIR / "artifacts"

BATCH_SIZE = 32
EPOCHS = 200
LEARNING_RATE = 0.001
TEST_SIZE = 0.2
RANDOM_STATE = 42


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


def train():

    ARTIFACT_DIR.mkdir(parents=True, exist_ok=True)

    # Load dataset
    df = pd.read_csv(DATA_PATH)

    X = df.drop(columns=["label"])
    y = df["label"]

    # Split dataset
    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=TEST_SIZE,
        random_state=RANDOM_STATE,
        stratify=y
    )

    # Scale features
    scaler = StandardScaler()

    X_train = scaler.fit_transform(X_train)
    X_test = scaler.transform(X_test)

    # Encode crop labels
    encoder = LabelEncoder()

    y_train = encoder.fit_transform(y_train)
    y_test = encoder.transform(y_test)

    # Convert to tensors
    X_train = torch.tensor(X_train, dtype=torch.float32)
    X_test = torch.tensor(X_test, dtype=torch.float32)

    y_train = torch.tensor(y_train, dtype=torch.long)
    y_test = torch.tensor(y_test, dtype=torch.long)

    # Create DataLoader
    train_dataset = TensorDataset(X_train, y_train)

    train_loader = DataLoader(
        train_dataset,
        batch_size=BATCH_SIZE,
        shuffle=True
    )

    # Initialize model
    input_size = X_train.shape[1]
    num_classes = len(encoder.classes_)

    model = CropNN(input_size, num_classes)

    criterion = nn.CrossEntropyLoss()

    optimizer = torch.optim.Adam(
        model.parameters(),
        lr=LEARNING_RATE
    )

    # Training loop
    for epoch in range(EPOCHS):

        model.train()
        total_loss = 0.0

        for features, labels in train_loader:

            optimizer.zero_grad()

            outputs = model(features)
            loss = criterion(outputs, labels)

            loss.backward()
            optimizer.step()

            total_loss += loss.item() * features.size(0)

        avg_loss = total_loss / len(train_dataset)

        if (epoch + 1) % 10 == 0 or epoch == 0:
            print(
                f"Epoch [{epoch + 1}/{EPOCHS}] "
                f"Loss: {avg_loss:.4f}"
            )

    # Evaluate model
    model.eval()

    with torch.no_grad():

        outputs = model(X_test)
        predictions = outputs.argmax(dim=1)

        accuracy = (
            (predictions == y_test)
            .float()
            .mean()
            .item()
        )

    print(f"\nTest Accuracy: {accuracy * 100:.2f}%")

    # Save model weights
    torch.save(
        model.state_dict(),
        ARTIFACT_DIR / "crop_model.pth"
    )

    # Save preprocessing objects
    joblib.dump(
        scaler,
        ARTIFACT_DIR / "scaler.joblib"
    )

    joblib.dump(
        encoder,
        ARTIFACT_DIR / "encoder.joblib"
    )

    # Save feature names
    joblib.dump(
        df.drop(columns=["label"]).columns.tolist(),
        ARTIFACT_DIR / "features.joblib"
    )

    # Save model configuration
    joblib.dump(
        {
            "input_size": input_size,
            "num_classes": num_classes
        },
        ARTIFACT_DIR / "config.joblib"
    )

    print("\nTraining complete!")
    print(f"Artifacts saved to: {ARTIFACT_DIR}")


if __name__ == "__main__":
    train()