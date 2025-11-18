const express = require("express");
const app = express();

// Middleware
app.use(express.json());
app.use(express.static("public")); // Serve HTML file

// Product data (minimum 5 products, 3 categories)
let products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 45000, inStock: true },
  { id: 2, name: "Phone", category: "Electronics", price: 25000, inStock: true },
  { id: 3, name: "Headphones", category: "Accessories", price: 1500, inStock: false },
  { id: 4, name: "Office Chair", category: "Furniture", price: 5500, inStock: true },
  { id: 5, name: "Keyboard", category: "Accessories", price: 1200, inStock: true }
];

// Default home route
app.get("/", (req, res) => {
  res.send("Welcome to Product API");
});

// GET all products
app.get("/products", (req, res) => {
  res.json(products);
});

// GET unique categories (object format as per assignment)
app.get("/products/categories", (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json({ categories });
});

// GET only in-stock products
app.get("/products/instock", (req, res) => {
  const inStockProducts = products.filter(p => p.inStock === true);
  res.json(inStockProducts);
});

// Server start
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
