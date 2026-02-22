const express = require("express");
const bodyParser = require("body-parser");
const { spawn } = require("child_process");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(bodyParser.json());
app.use((req, res, next) => {
  // Allow CORS for local dev
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  next();
});
app.use(express.static(path.join(__dirname, "Frontend")));

// POST /sort endpoint
app.post("/sort", (req, res) => {
  const { algorithm, array } = req.body;

  if (!algorithm || !array) {
    return res.status(400).json({ error: "Algorithm and array required" });
  }

  // Call Python script for sorting
  const py = spawn("python", [
    `./algorithms/${algorithm}.py`,
    JSON.stringify(array),
  ]);

  let output = "";
  let errorOutput = "";

  py.stdout.on("data", (data) => {
    output += data.toString();
  });

  py.stderr.on("data", (data) => {
    errorOutput += data.toString();
  });

  py.on("close", (code) => {
    if (code !== 0) {
      console.error(errorOutput);
      return res.status(500).json({ error: "Python script error" });
    }

    try {
      const steps = JSON.parse(output);
      res.json({ steps });
    } catch (err) {
      res.status(500).json({ error: "Failed to parse Python output" });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Sorting server running on http://localhost:${PORT}`);
});
