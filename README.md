# Mini AI Sales Prediction System

Mini sistem berbasis **Fullstack + Machine Learning** untuk mengelola
data penjualan dan memprediksi apakah suatu produk **Laris atau Tidak
Laris** berdasarkan data historis.

Project ini dibuat sebagai bagian dari **Fullstack Engineer Technical
Test** dengan fokus pada:

- Code Quality
- System Thinking
- Integrasi Machine Learning ke Backend
- REST API Development

---

# Tech Stack

## Frontend

- React JS
- JavaScript (ES6+)
- Axios

## Backend

- Python
- FastAPI
- JWT Authentication (dummy)

## Machine Learning

- Scikit-learn
- Pandas
- NumPy
- Joblib

---

# System Architecture

    User
      |
      v
    React Frontend (Dashboard)
      |
      | HTTP Request (Axios)
      v
    FastAPI Backend (REST API)
      |
      |---- /login
      |---- /sales
      |---- /predict
      |
      v
    Machine Learning Model
    (RandomForest / Logistic Regression)
      |
      v
    model.pkl
      |
      v
    Training Data
    sales_data.csv

---

# Data Flow

1.  User membuka dashboard React.
2.  User melakukan login melalui endpoint `/login`.
3.  React mengirim request ke FastAPI backend menggunakan Axios.
4.  Backend menyediakan endpoint:
    - `/login` → autentikasi user
    - `/sales` → mengambil data penjualan dari CSV
    - `/predict` → melakukan prediksi produk.
5.  Endpoint `/sales` membaca dataset menggunakan Pandas.
6.  Endpoint `/predict` memanggil model Machine Learning yang telah
    dilatih.
7.  Model menerima input:
    - jumlah_penjualan
    - harga
    - diskon
8.  Model menghasilkan output klasifikasi:
    - Laris
    - Tidak Laris
9.  Hasil prediksi dikirim kembali ke frontend dan ditampilkan pada
    dashboard.

---

# Project Structure

    mini-ai-sales-system
    │
    ├── backend
    │   ├── main.py
    │   ├── auth.py
    │   ├── model_loader.py
    │   ├── schemas.py
    │   └── requirements.txt
    │
    ├── ml
    │   ├── train_model.py
    │   └── model.pkl
    │
    ├── frontend
    │   └── react-app
    │
    ├── data
    │   └── sales_data.csv
    │
    └── README.md

---

# Machine Learning

## Problem Type

Classification

## Input Features

- jumlah_penjualan
- harga
- diskon

## Output

- Laris
- Tidak Laris

## Training Process

1.  Load dataset menggunakan Pandas
2.  Preprocessing data
3.  Split dataset (train/test)
4.  Train model menggunakan Scikit-learn
5.  Evaluasi model menggunakan Accuracy
6.  Simpan model menggunakan Joblib

Model disimpan dalam file:

`ml/model.pkl`

---

# Backend API

Backend menggunakan **FastAPI** untuk menyediakan REST API.

Base URL:

`http://localhost:8000`

### Login

POST `/login`

Request:

```json
{
  "username": "admin",
  "password": "admin"
}
```

Response:

```json
{
  "access_token": "JWT_TOKEN",
  "token_type": "bearer"
}
```

### Get Sales Data

GET `/sales`

### Predict Product Status

POST `/predict`

Request:

```json
{
  "jumlah_penjualan": 100,
  "harga": 45000,
  "diskon": 5
}
```

Response:

```json
{
  "prediction": "Laris"
}
```

---

# API Documentation

FastAPI menyediakan dokumentasi otomatis menggunakan Swagger UI.

Buka:

http://localhost:8000/docs

atau

http://localhost:8000/redoc

---

# Cara Menjalankan Project

## 1. Clone Repository

    git clone https://github.com/humanra24/mini-ai-sales-prediction-system.git
    cd mini-ai-sales-system

## 2. Setup Backend

    cd backend
    python -m pip install -r requirements.txt
    uvicorn main:app --reload

Backend berjalan di:

http://localhost:8000

## 3. Train Machine Learning Model

    cd ../ml
    python train_model.py

## 4. Setup Frontend

    cd ../frontend/react-app
    npm install
    npm start

Frontend berjalan di:

http://localhost:3000

info login:

username: admin
password : admin

---

# Dashboard Features

- Login sederhana
- Tabel data penjualan
- Form prediksi produk
- Integrasi API dengan backend

---

# Assumptions

1.  Dataset disimpan dalam file CSV.
2.  Autentikasi menggunakan dummy user.
3.  Model Machine Learning dilatih secara offline.
4.  Fokus project pada integrasi ML ke backend, bukan akurasi model.

---

# Screenshot

## Login Page

Halaman login sederhana untuk autentikasi user.

![Login](docs/login.png)

---

## Sales Dashboard

Menampilkan data penjualan dari dataset CSV.

![Dashboard](docs/sales.png)

---

## Prediction Feature

Form untuk melakukan prediksi apakah produk **Laris** atau **Tidak Laris** menggunakan model Machine Learning.

![Prediction](docs/predict1.png)
![Prediction](docs/predict2.png)
![Prediction](docs/predict3.png)

---

# Conclusion

Project ini menunjukkan implementasi **Fullstack Application dengan
integrasi Machine Learning**, mencakup:

- REST API menggunakan FastAPI
- Dashboard menggunakan React
- Model Machine Learning menggunakan Scikit-learn
- Integrasi prediksi ML ke backend API

---

# Author

Created by **Human Rasman Adin**

Fullstack Engineer Candidate – Technical Test
