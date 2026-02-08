import pandas as pd
import numpy as np
import joblib
import os

from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime


app = Flask(__name__)
CORS(app)


BASE_DIR = os.path.dirname(os.path.abspath(__file__))

model_path = os.path.join(BASE_DIR, "sales_model.pkl")
scaler_path = os.path.join(BASE_DIR, "scaler.pkl")
csv_path = os.path.join(BASE_DIR, "Sample-Superstore.csv")

model = joblib.load(model_path)
scaler = joblib.load(scaler_path)

df = pd.read_csv(csv_path, encoding="ISO-8859-1")


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "status": "success",
        "message": "Smart Sales Predictor API Running"
    })

@app.route("/predict", methods=["POST"])
def predict():

    try:
        data = request.get_json()

        # Get Inputs
        profit = float(data.get("profit"))
        discount = float(data.get("discount"))
        quantity = float(data.get("quantity"))

        month_data = data.get("month")

        # Convert month name to number
        if isinstance(month_data, str):

            month_map = {
                "January": 1,
                "February": 2,
                "March": 3,
                "April": 4,
                "May": 5,
                "June": 6,
                "July": 7,
                "August": 8,
                "September": 9,
                "October": 10,
                "November": 11,
                "December": 12
            }

            month = month_map.get(month_data, 1)

        else:
            month = int(month_data)

        # Auto year
        year = datetime.now().year

        # Prepare Input
        X = np.array([[profit, discount, quantity, year, month]])

        # Scale
        X_scaled = scaler.transform(X)

        # Predict
        result = model.predict(X_scaled)[0]

        return jsonify({
            "predicted_sales": round(float(result), 2),
            "year": year,
            "status": "success"
        })


    except Exception as e:

        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

@app.route("/dashboard", methods=["GET"])
def dashboard():

    try:

        # KPIs
        total_sales = df["Sales"].sum()
        total_profit = df["Profit"].sum()
        total_customers = df["Customer ID"].nunique()

        # Average Order Value
        avg_order = df["Sales"].mean()

        # Profit Margin %
        profit_margin = (total_profit / total_sales) * 100

        # Convert Date
        df["Order Date"] = pd.to_datetime(df["Order Date"])

        # Monthly Sales
        monthly_sales = df.groupby(
            df["Order Date"].dt.month
        )["Sales"].sum()

        months = monthly_sales.index.tolist()
        sales = monthly_sales.values.tolist()

        return jsonify({

            # Business Metrics
            "total_sales": round(float(total_sales), 2),
            "total_profit": round(float(total_profit), 2),
            "total_customers": int(total_customers),

            "avg_order": round(float(avg_order), 2),
            "profit_margin": round(float(profit_margin), 2),

            # Trend Data
            "monthly": {
                "months": months,
                "sales": sales
            },

            "status": "success"
        })


    except Exception as e:

        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500


if __name__ == "__main__":

    app.run(host="0.0.0.0", port=5000, debug=True)
