const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Mock Products Database
const products = [
  { id: 1, name: "Fresh Apples", category: "Fruits", price: 2.50, image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6fac6?auto=format&fit=crop&q=80&w=500" },
  { id: 2, name: "Organic Bananas", category: "Fruits", price: 1.20, image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&q=80&w=500" },
  { id: 3, name: "Whole Milk 1L", category: "Dairy", price: 1.50, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=500" },
  { id: 4, name: "Farm Eggs (1 Dozen)", category: "Dairy", price: 3.00, image: "https://images.unsplash.com/photo-1506976785307-8732e854fa02?auto=format&fit=crop&q=80&w=500" },
  { id: 5, name: "Whole Wheat Bread", category: "Bakery", price: 2.00, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=500" },
  { id: 6, name: "Fresh Spinach", category: "Vegetables", price: 1.80, image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=500" },
  { id: 7, name: "Tomatoes", category: "Vegetables", price: 2.20, image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=500" },
  { id: 8, name: "Potatoes", category: "Vegetables", price: 3.50, image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=500" }
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  // Mock login logic
  if (email && password) {
    res.json({ token: 'mock-jwt-token-123', user: { email, name: email.split('@')[0] } });
  } else {
    res.status(400).json({ message: 'Invalid credentials' });
  }
});

app.post('/api/checkout', (req, res) => {
  const { items, paymentDetails } = req.body;
  if (!items || items.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' });
  }
  // Mock successful payment
  res.json({ message: 'Payment successful, order placed!', orderId: Math.floor(Math.random() * 10000) });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
