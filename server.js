const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// Store last received data (memory)
let lastData = null;

// API endpoint for ESP-12F
app.post("/api/data", (req, res) => {
  lastData = {
    receivedAt: new Date().toISOString(),
    payload: req.body
  };

  console.log("Received data:", lastData);

  res.json({ status: "ok" });
});

// Serve frontend
app.use(express.static("public"));

// Endpoint for webpage to fetch data
app.get("/api/latest", (req, res) => {
  res.json(lastData || { status: "no data yet" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
