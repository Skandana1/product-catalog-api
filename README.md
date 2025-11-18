# Product Catalog API

## Project Description
This is a simple Product Display API built using Node.js and Express. It allows users to fetch product data, view unique categories, and see in-stock products. A simple frontend page displays the products dynamically.

**Technologies Used:**  
- Node.js  
- Express.js  
- HTML, CSS, JavaScript  

---

## Project Structure
product-api/
│
├── index.js # Main server file
├── package.json # Project dependencies
├── .gitignore # Git ignore file
├── README.md # Project documentation
└── public/ # Static frontend files
└── index.html # Frontend page


---

## API Documentation

### 1. Get All Products
- **URL:** `/products`  
- **Method:** GET  
- **Description:** Returns a list of all products.  
- **Sample Response:**
```json
[
  { "id": 1, "name": "Laptop", "category": "Electronics", "price": 45000, "inStock": true },
  { "id": 2, "name": "Phone", "category": "Electronics", "price": 25000, "inStock": true }
]


 2. Get Unique Categories

URL: /products/categories

Method: GET

Description: Returns a list of unique product categories.

Sample Response: {
  "categories": ["Electronics", "Accessories", "Furniture"]
}

3. Get In-Stock Products

URL: /products/instock

Method: GET

Description: Returns only products that are currently in stock.

Sample Response: [
  { "id": 1, "name": "Laptop", "category": "Electronics", "price": 45000, "inStock": true }
]


Installation & Setup Instructions

Clone the repository:

git clone <your-github-repo-link>


Navigate to project folder:

cd product-api


Install dependencies:

npm install


Run the server:

node index.js


Open frontend in browser:

http://localhost:3000


Test API endpoints:

/products

/products/categories

/products/instock


GitHub Repository:



Author
Sangita Skandana