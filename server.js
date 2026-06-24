const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/energy", (req, res) => {
  res.json({
    voltage: 230,
    current: 5,
    power: 1150,
    units: 12.5
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});