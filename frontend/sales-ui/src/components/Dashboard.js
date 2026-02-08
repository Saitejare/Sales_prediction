import { useEffect, useState } from "react";
import { getDashboard } from "../api";

import {
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

export default function Dashboard() {

  const [data, setData] = useState(null);

  useEffect(() => {
    getDashboard().then(res => {
      setData(res.data);
    });
  }, []);

  if (!data) return <p>Loading...</p>;

  const chartData = data.monthly.months.map((m, i) => ({
    month: m,
    sales: data.monthly.sales[i]
  }));

  return (
    <div className="page">

      <h2>Dashboard</h2>

      <div className="grid">

        <div className="card blue">
          <h3>Total Sales</h3>
          <p>₹{data.total_sales}</p>
        </div>

        <div className="card green">
          <h3>Total Profit</h3>
          <p>₹{data.total_profit}</p>
        </div>

        <div className="card yellow">
          <h3>Customers</h3>
          <p>{data.total_customers}</p>
        </div>

        <div className="card purple">
          <h3>Avg Order</h3>
          <p>₹{data.avg_order}</p>
        </div>

        <div className="card orange">
          <h3>Profit Margin</h3>
          <p>{data.profit_margin}%</p>
        </div>

      </div>

      <h3>Monthly Sales Trend</h3>

      <ResponsiveContainer width="80%" height={300}>

        <LineChart data={chartData}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />
          <YAxis />

          <Tooltip />

          <Line dataKey="sales" />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}
