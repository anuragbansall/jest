const express = require("express");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.post("/api/auth/register", (req, res) => {
  const { username, email, password } = req.body;

  res.status(201).json({
    message: "User registered successfully",
    user: { username, email },
  });
});

module.exports = app;
