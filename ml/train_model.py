import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score
import joblib


# =========================
# 1. Load Dataset
# =========================
df = pd.read_csv("../data/sales_data.csv")

print("Data Preview:")
print(df.head())


# =========================
# 2. Preprocessing
# =========================

# ubah label menjadi angka
df["status"] = df["status"].map({
    "Laris": 1,
    "Tidak": 0,
    "Tidak Laris": 0
})

# fitur input
X = df[["jumlah_penjualan", "harga", "diskon"]]

# target
y = df["status"]


# =========================
# 3. Split Data
# =========================
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.2,
    random_state=42
)


# =========================
# 4. Training Model
# =========================
model = LogisticRegression()

model.fit(X_train, y_train)


# =========================
# 5. Evaluasi
# =========================
y_pred = model.predict(X_test)

accuracy = accuracy_score(y_test, y_pred)

print("Model Accuracy:", accuracy)


# =========================
# 6. Save Model
# =========================
joblib.dump(model, "model.pkl")

print("Model berhasil disimpan sebagai model.pkl")