// server.js
const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// ✅ MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",        // change if your MySQL user is different
  password: "",        // add your MySQL password if set
  database: "login_db" // must match the database you created
});

db.connect((err) => {
  if (err) {
    console.error("MySQL connection failed:", err);
    return;
  }
  console.log("MySQL Connected!");
});

// ✅ Register route (no email sending)
app.post("/register", (req, res) => {
  const { name, email, password, role } = req.body;

  db.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, password, role],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).send("Error registering user");
      }
      res.send("Registration success!");
    }
  );
});

// ✅ Login route
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ? AND password = ?",
    [email, password],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).send("Error logging in");
      }
      if (results.length > 0) {
        res.send("Login success");
      } else {
        res.send("Invalid credentials");
      }
    }
  );
});

// ✅ Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
