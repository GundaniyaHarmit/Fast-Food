const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');
const multer = require('multer');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, 'uploads/'));
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

app.post('/api/upload', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('No file uploaded.');
    }
    const imageUrl = `http://localhost:${PORT}/uploads/${req.file.filename}`;
    res.status(200).json({ imageUrl });
});

// Signup
app.post('/api/signup', async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [name, email, password]
        );
        res.status(201).send('Signup successful!');
    } catch (err) {
        console.error(err);
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).send('Email already exists!');
        }
        res.status(500).send('Signup failed!');
    }
});

// Login
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const [rows] = await db.execute(
            'SELECT id, name, email FROM users WHERE email = ? AND password = ?',
            [email, password]
        );
        if (rows.length > 0) {
            res.status(200).json({ user: rows[0] });
        } else {
            res.status(401).send('Invalid email or password');
        }
    } catch (err) {
        console.error(err);
        res.status(500).send('Login failed');
    }
});

// Admin Login
app.post('/api/admin/login', async (req, res) => {
    const { name, password } = req.body;
    try {
        const [rows] = await db.execute(
            'SELECT id, name FROM admins WHERE name = ? AND password = ?',
            [name, password]
        );
        if (rows.length > 0) {
            res.status(200).json({ user: { ...rows[0], role: 'admin' } });
        } else {
            res.status(401).send('Invalid admin credentials');
        }
    } catch (err) {
        console.error(err);
        res.status(500).send('Admin login failed');
    }
});

// Get all admins
app.get('/api/admins', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT id, name, created_at FROM admins ORDER BY created_at DESC');
        res.status(200).json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error fetching admins');
    }
});

// Add a new admin
app.post('/api/admins', async (req, res) => {
    const { name, password } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO admins (name, password) VALUES (?, ?)',
            [name, password]
        );
        res.status(201).json({ id: result.insertId, message: 'Admin added successfully' });
    } catch (err) {
        console.error(err);
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).send('Admin name already exists!');
        }
        res.status(500).send('Error adding admin');
    }
});

// Update an admin
app.put('/api/admins/:id', async (req, res) => {
    const { id } = req.params;
    const { name, password } = req.body;
    try {
        if (password) {
            await db.execute('UPDATE admins SET name = ?, password = ? WHERE id = ?', [name, password, id]);
        } else {
            await db.execute('UPDATE admins SET name = ? WHERE id = ?', [name, id]);
        }
        res.status(200).send('Admin updated successfully');
    } catch (err) {
        console.error(err);
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).send('Admin name already exists!');
        }
        res.status(500).send('Error updating admin');
    }
});

// Delete an admin
app.delete('/api/admins/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.execute('DELETE FROM admins WHERE id = ?', [id]);
        res.status(200).send('Admin deleted successfully');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error deleting admin');
    }
});

// Get all products
app.get('/api/products', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM products');
        res.status(200).json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error fetching products');
    }
});

// Add a new product
app.post('/api/products', async (req, res) => {
    const { name, description, price, image, category } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO products (name, description, price, image, category) VALUES (?, ?, ?, ?, ?)',
            [name, description, price, image, category]
        );
        res.status(201).json({ id: result.insertId, message: 'Product added successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).send('Error adding product');
    }
});

// Update a product
app.put('/api/products/:id', async (req, res) => {
    const { id } = req.params;
    const { name, description, price, image, category } = req.body;
    try {
        await db.execute(
            'UPDATE products SET name = ?, description = ?, price = ?, image = ?, category = ? WHERE id = ?',
            [name, description, price, image, category, id]
        );
        res.status(200).send('Product updated successfully');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error updating product');
    }
});

// Delete a product
app.delete('/api/products/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.execute('DELETE FROM products WHERE id = ?', [id]);
        res.status(200).send('Product deleted successfully');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error deleting product');
    }
});

// Get all orders (Admin)
app.get('/api/orders', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM orders ORDER BY created_at DESC');
        res.status(200).json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error fetching orders');
    }
});

// Checkout / Place Order
app.post('/api/checkout', async (req, res) => {
    const { items, paymentDetails, userId } = req.body;
    const total_amount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const address = paymentDetails.address;

    try {
        const [orderResult] = await db.execute(
            'INSERT INTO orders (user_id, total_amount, address) VALUES (?, ?, ?)',
            [userId || null, total_amount, address]
        );
        const orderId = orderResult.insertId;

        for (const item of items) {
            await db.execute(
                'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
                [orderId, item.id, item.quantity, item.price]
            );
        }

        res.status(200).json({ message: 'Order placed successfully', orderId });
    } catch (err) {
        console.error(err);
        res.status(500).send('Error placing order');
    }
});

// Add a new message (Contact Us Form)
app.post('/api/contact', async (req, res) => {
    const { firstName, lastName, email, message } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO messages (first_name, last_name, email, message) VALUES (?, ?, ?, ?)',
            [firstName, lastName, email, message]
        );
        res.status(201).json({ id: result.insertId, message: 'Message sent successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).send('Error saving message');
    }
});

// Get all messages (Admin)
app.get('/api/messages', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM messages ORDER BY created_at DESC');
        res.status(200).json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error fetching messages');
    }
});

// Delete a message (Admin)
app.delete('/api/messages/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.execute('DELETE FROM messages WHERE id = ?', [id]);
        res.status(200).send('Message deleted successfully');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error deleting message');
    }
});

// Get all users (Admin)
app.get('/api/users', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT id, name, email, created_at FROM users ORDER BY created_at DESC');
        res.status(200).json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error fetching users');
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
