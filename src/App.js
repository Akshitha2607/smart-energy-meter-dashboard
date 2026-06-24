 import React, { useState, useEffect } from "react";
 import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
function App() {
  const energyData = {
  voltage: 230,
  current: 5,
  power: 1150,
  units: 12.5
};
const [data, setData] = useState(energyData);

useEffect(() => {
  fetch("http://localhost:5000/api/energy")
    .then((response) => response.json())
    .then((result) => {
      setData(result);
    })
    .catch((error) => {
      console.log(error);
    });
}, []);
  const chartData = [
  { time: "10 AM", power: 1150 },
  { time: "11 AM", power: 1094 },
  { time: "12 PM", power: 1183 },
  { time: "1 PM", power: 1200 }
];
 const dailyData = [
  { day: "Mon", units: 12 },
  { day: "Tue", units: 15 },
  { day: "Wed", units: 10 },
  { day: "Thu", units: 18 },
  { day: "Fri", units: 14 }
];
const pieData = [
  { name: "Voltage", value: 230 },
  { name: "Current", value: 5 },
  { name: "Power", value: 1150 }
];
const unitsConsumed = data.units;
const estimatedBill = unitsConsumed * 7;
const peakUsage = 1200;
const powerFactor = 0.95;
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1
  style={{
    color: "#2c3e50",
    textAlign: "center",
    marginBottom: "10px"
  }}
>
  ⚡ Smart Energy Meter Dashboard
</h1>
<p>Real-Time Energy Monitoring System</p>
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "20px",
        }}
      >
        <div style={cardStyle}>
          <h3>Voltage</h3>
         <p>{data.voltage}V</p>
        </div>

        <div style={cardStyle}>
          <h3>Current</h3>
         <p>{data.current}A</p>
        </div>

        <div style={cardStyle}>
          <h3>Power</h3>
         <p>{data.power}W</p>
        </div>

        <div style={cardStyle}>
          <h3>Units Consumed</h3>
          <p>{unitsConsumed}kWh</p>
        </div>

        <div style={cardStyle}>
          <h3>Estimated Bill</h3>
          <p>₹{estimatedBill}</p>
        </div>
        <div style={cardStyle}>
  <h3>Peak Usage</h3>
  <p>{peakUsage}W</p>
</div>
<div style={cardStyle}>
  <h3>Power Factor</h3>
  <p>{powerFactor}</p>
</div>
        <div style={cardStyle}>
  <h3>System Status</h3>
  <p>🟢 Active</p>
  <p>Last Updated: {new Date().toLocaleTimeString()}</p>
  <p>⚡ Current Power: 1150W</p>
</div>
      </div>
      <h2 style={{ marginTop: "30px" }}>Recent Readings</h2>

<table
  style={{
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px",
  }}
>
  <thead>
    <tr>
      <th style={{ border: "1px solid #ddd", padding: "10px" }}>
        Time
      </th>
      <th style={{ border: "1px solid #ddd", padding: "10px" }}>
        Voltage
      </th>
      <th style={{ border: "1px solid #ddd", padding: "10px" }}>
        Current
      </th>
      <th style={{ border: "1px solid #ddd", padding: "10px" }}>
        Power
      </th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td style={{ border: "1px solid #ddd", padding: "10px" }}>
        10:00 AM
      </td>
      <td style={{ border: "1px solid #ddd", padding: "10px" }}>
        230V
      </td>
      <td style={{ border: "1px solid #ddd", padding: "10px" }}>
        5A
      </td>
      <td style={{ border: "1px solid #ddd", padding: "10px" }}>
        1150W
      </td>
    </tr>

    <tr>
      <td style={{ border: "1px solid #ddd", padding: "10px" }}>
        11:00 AM
      </td>
      <td style={{ border: "1px solid #ddd", padding: "10px" }}>
        228V
      </td>
      <td style={{ border: "1px solid #ddd", padding: "10px" }}>
        4.8A
      </td>
      <td style={{ border: "1px solid #ddd", padding: "10px" }}>
        1094W
      </td>
    </tr>

    <tr>
      <td style={{ border: "1px solid #ddd", padding: "10px" }}>
        12:00 PM
      </td>
      <td style={{ border: "1px solid #ddd", padding: "10px" }}>
        232V
      </td>
      <td style={{ border: "1px solid #ddd", padding: "10px" }}>
        5.1A
      </td>
      <td style={{ border: "1px solid #ddd", padding: "10px" }}>
        1183W
      </td>
    </tr>
  </tbody>
</table>
<h2 style={{ marginTop: "30px" }}>Energy Consumption Trend</h2>

<ResponsiveContainer width="100%" height={300}>
  <LineChart data={chartData}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="time" />
    <YAxis />
    <Tooltip />
    <Line
      type="monotone"
      dataKey="power"
      stroke="#8884d8"
      strokeWidth={3}
    />
  </LineChart>
</ResponsiveContainer>
<h2 style={{ marginTop: "30px" }}>Daily Energy Consumption</h2>

<ResponsiveContainer width="100%" height={300}>
  <BarChart data={dailyData}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="day" />
    <YAxis />
    <Tooltip />
    <Bar dataKey="units" fill="#82ca9d" />
  </BarChart>
</ResponsiveContainer>
<h2 style={{ marginTop: "30px" }}>Power Distribution</h2>

<ResponsiveContainer width="100%" height={300}>
  <PieChart>
    <Pie
      data={pieData}
      dataKey="value"
      nameKey="name"
      outerRadius={100}
      fill="#8884d8"
      label
    />
    <Tooltip />
  </PieChart>
</ResponsiveContainer>
<h2>Dashboard Summary</h2>

<div
  style={{
    border: "1px solid #ddd",
    padding: "15px",
    borderRadius: "10px",
    marginTop: "10px",
    marginBottom: "20px"
  }}
>
  <p>Total Units Consumed Today: {unitsConsumed} kWh</p>
<p>Peak Usage Recorded: {peakUsage}W</p>
<p>Estimated Daily Cost: ₹{estimatedBill}</p>
</div>
<h2>Power Alerts</h2>


<div
  style={{
    border: "1px solid red",
    padding: "10px",
    borderRadius: "8px",
    backgroundColor: "#ffe6e6",
    marginTop: "20px"
  }}
>
  ⚠ High Power Consumption Detected at 1 PM
</div>
<hr style={{ marginTop: "30px" }} />

<p style={{ textAlign: "center", color: "gray" }}>
  Smart Energy Meter Dashboard | Internship Project 2026
</p>
    </div>
  );
}


const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "20px",
  width: "180px",
  boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
  backgroundColor: "#f8f9fa",
};

export default App;





