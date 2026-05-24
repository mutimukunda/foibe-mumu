const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const session = require("express-session");

const app = express();

/* ================= MIDDLEWARE ================= */
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(
  session({
    secret: "mysessionsecret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      maxAge: 1000 * 60 * 60,
    },
  })
);

/* ================= DATABASE ================= */
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "trade_management",
});

db.connect((err) => {
  if (err) console.log("DB Error:", err);
  else console.log("Database Connected");
});

/* ================= AUTH ================= */

/* REGISTER */
app.post("/api/register", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "INSERT INTO users (username,password) VALUES (?,?)",
    [username, password],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ success: true, message: "Account Created" });
    }
  );
});

/* LOGIN */
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username=? AND password=?",
    [username, password],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length > 0) {
        req.session.user = result[0];

        res.json({
          success: true,
          message: "Login Successful",
          user: req.session.user,
        });
      } else {
        res.status(401).json({
          success: false,
          message: "Invalid credentials",
        });
      }
    }
  );
});

/* CHECK AUTH */
app.get("/api/check-auth", (req, res) => {
  if (req.session.user) {
    res.json({ loggedIn: true, user: req.session.user });
  } else {
    res.json({ loggedIn: false });
  }
});

/* LOGOUT */
app.post("/api/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.json({ success: true, message: "Logged out" });
  });
});

/* ================= CUSTOMERS ================= */

/* CREATE */
app.post("/api/customers", (req, res) => {
  const { customername, phone, email, address } = req.body;

  db.query(
    "INSERT INTO customers (customername,phone,email,address) VALUES (?,?,?,?)",
    [customername, phone, email, address],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ success: true, message: "Customer Added" });
    }
  );
});

/* GET */
app.get("/api/customers", (req, res) => {
  db.query("SELECT * FROM customers", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

/* DELETE */
app.delete("/api/customers/:id", (req, res) => {
  db.query(
    "DELETE FROM customers WHERE customerid=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ success: true, message: "Customer Deleted" });
    }
  );
});

/* ================= PRODUCTS ================= */

/* GET */
app.get("/api/products", (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

/* CREATE */
app.post("/api/products", (req, res) => {
  const { productname, category, quantity, unitprice } = req.body;

  db.query(
    "INSERT INTO products(productname,category,quantity,unitprice) VALUES (?,?,?,?)",
    [productname, category, quantity, unitprice],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ success: true, message: "Product Created" });
    }
  );
});

/* UPDATE */
app.put("/api/products/:id", (req, res) => {
  const { productname, category, quantity, unitprice } = req.body;

  db.query(
    "UPDATE products SET productname=?,category=?,quantity=?,unitprice=? WHERE productid=?",
    [productname, category, quantity, unitprice, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ success: true, message: "Product Updated" });
    }
  );
});

/* DELETE */
app.delete("/api/products/:id", (req, res) => {
  db.query(
    "DELETE FROM products WHERE productid=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ success: true, message: "Product Deleted" });
    }
  );
});

/* ================= SERVER ================= */
app.listen(5000, () => {
  console.log("Server Running On Port 5000");
});