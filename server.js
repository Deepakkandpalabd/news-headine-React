const express = require("express");
const path = require("path");

const app = express();

// Serve static files from React app
app.use(express.static(path.join(__dirname, "build")));

// All other routes -> index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
