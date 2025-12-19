const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

// =========================
// DATABASE CONNECTION
// =========================
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'flutter_crud',
});

db.connect(err => {
  if (err) console.error('Database gagal:', err);
  else console.log('Database berhasil terhubung!');
});

// =========================
// TEST API
// =========================
app.get('/', (req, res) => res.send('Node.js API is running!'));

// =========================
// GET ALL PRODUCTS
// =========================
app.get('/products', (req, res) => {
  db.query('SELECT * FROM products', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    const formattedResults = results.map(r => ({
      id: r.id,
      name: r.name,
      description: r.description || '',
      price: parseFloat(r.price),
      stock: r.stock,
    }));

    res.json(formattedResults);
  });
});

// =========================
// POST ADD PRODUCT
// =========================
app.post('/products', (req, res) => {
  const { name, description = '', price, stock } = req.body;

  if (!name || price == null || stock == null) {
    return res.status(400).json({ error: 'Name, price, and stock are required' });
  }

  db.query(
    'INSERT INTO products (name, description, price, stock) VALUES (?, ?, ?, ?)',
    [name, description, price, stock],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Product added', id: results.insertId });
    }
  );
});

// =========================
// PUT UPDATE PRODUCT
// =========================
app.put('/products/:id', (req, res) => {
  const { id } = req.params;
  const { name, description = '', price, stock } = req.body;

  if (!name || price == null || stock == null) {
    return res.status(400).json({ error: 'Name, price, and stock are required' });
  }

  db.query(
    'UPDATE products SET name=?, description=?, price=?, stock=? WHERE id=?',
    [name, description, price, stock, id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Product updated' });
    }
  );
});

// =========================
// DELETE PRODUCT
// =========================
app.delete('/products/:id', (req, res) => {
  const { id } = req.params;

  db.query('DELETE FROM products WHERE id=?', [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Product deleted' });
  });
});

// =========================
// RUN SERVER
// =========================
app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
