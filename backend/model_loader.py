import joblib
import os

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "../ml/model.pkl"
)

model = joblib.load(MODEL_PATH)


def predict_sales(jumlah_penjualan, harga, diskon):

    data = [[jumlah_penjualan, harga, diskon]]

    prediction = model.predict(data)[0]

    if prediction == 1:
        return "Laris"

    return "Tidak Laris"