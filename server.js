const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Mock Databases in Memory (No installation or internet needed!)
let localUsers = [];
let localProducts = [
    { name: "Sample Laptop", price: 45000, description: "High performance gaming laptop" },
    { name: "Wireless Mouse", price: 1200, description: "Ergonomic 2.4GHz mouse" }
];

console.log('Database Connected Successfully (Local Memory Mode)');

// 1. Auth Route
app.post('/api/login', (req, res) => {
    const { username, role } = req.body;
    let user = localUsers.find(u => u.username === username && u.role === role);
    if (!user) {
        user = { username, role };
        localUsers.push(user);
    }
    res.json({ message: "Login successful", user });
});

// 2. Get Products
app.get('/api/products', (req, res) => {
    res.json(localProducts);
});

// 3. Add Product
app.post('/api/products', (req, res) => {
    const { name, price, description } = req.body;
    const newProduct = { name, price: Number(price), description };
    localProducts.push(newProduct);
    res.json({ message: "Product Added Successfully!", product: newProduct });
});

app.listen(5000, () => console.log('Server running on port 5000'));