from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd

from schemas import LoginRequest, PredictRequest
from auth import authenticate_user, create_token
from model_loader import predict_sales

app = FastAPI(title="Mini AI Sales Prediction API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"message": "API Running"}


@app.post("/login")
def login(data: LoginRequest):

    if not authenticate_user(data.username, data.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_token(data.username)

    return {"access_token": token}


@app.get("/sales")
def get_sales():

    df = pd.read_csv("../data/sales_data.csv")

    return df.to_dict(orient="records")


@app.post("/predict")
def predict(data: PredictRequest):

    result = predict_sales(
        data.jumlah_penjualan,
        data.harga,
        data.diskon
    )

    return {"prediction": result}