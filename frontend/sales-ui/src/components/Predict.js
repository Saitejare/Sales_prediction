import { useState } from "react";
import { predictSales } from "../api";

export default function Predict() {

  const [form, setForm] = useState({
    profit: "",
    discount: "",
    quantity: "",
    month: "January"
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const handleSubmit = async () => {

    if (!form.profit || !form.discount || !form.quantity) {
      alert("Please fill all fields");
      return;
    }

    try {

      setLoading(true);

      const payload = {
        profit: Number(form.profit),
        discount: Number(form.discount),
        quantity: Number(form.quantity),
        month: form.month
      };

      const res = await predictSales(payload);

      setResult(res.data);

      setLoading(false);

    } catch (err) {

      console.log(err);
      alert("Server Error");

      setLoading(false);
    }
  };


  return (
    <div className="predict-page">

      <div className="predict-card">

        <h2>📊 Sales Prediction</h2>

        <p className="subtitle">
          Enter business values to predict future sales
        </p>


        {/* Profit */}
        <div className="input-group">
          <label>Profit (₹)</label>
          <input
            type="number"
            name="profit"
            placeholder="Enter profit"
            onChange={handleChange}
          />
        </div>


        {/* Discount */}
        <div className="input-group">
          <label>Discount</label>
          <input
            type="number"
            step="0.01"
            name="discount"
            placeholder="Enter discount"
            onChange={handleChange}
          />
        </div>


        {/* Quantity */}
        <div className="input-group">
          <label>Quantity</label>
          <input
            type="number"
            name="quantity"
            placeholder="Enter quantity"
            onChange={handleChange}
          />
        </div>


        {/* Month */}
        <div className="input-group">
          <label>Month</label>

          <select name="month" onChange={handleChange}>
            {[
              "January","February","March","April",
              "May","June","July","August",
              "September","October","November","December"
            ].map(m => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </div>


        {/* Button */}
        <button
          className="predict-btn"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Predicting..." : "🚀 Predict Sales"}
        </button>


        {/* Result */}
        {result && (

          <div className="result-box">

            <h3>📈 Prediction Result</h3>

            <p>
              Sales: <span>₹{result.predicted_sales}</span>
            </p>

            <p>
              Year: <span>{result.year}</span>
            </p>

          </div>
        )}

      </div>

    </div>
  );
}
