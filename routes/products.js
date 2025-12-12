const express = require('express');
const Product = require('../models/Product');
const authenticate = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticate, (req, res) => {
  try {
    const { title, description, price, image, category } = req.body;

    const product = Product.create(title, description, price, image, category);
    res.status(201).json({
      message: 'Product created successfully',
      product,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/', (req, res) => {
  try {
    const products = Product.getAll();
    res.json({
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch Products' });
  }
});

router.get('/:id', (req, res) => {
  try {
    const product = Product.getById(req.params.id);
    res.json({ product });
  } catch (error) {
    if (error.message === 'Product not found') {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to fetch Product' });
  }
});

router.put('/:id', authenticate, (req, res) => {
  try {
    const { title, description, price, image, category } = req.body;
    const updates = {};

    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;
    if (price !== undefined) updates.price = price;
    if (image !== undefined) updates.image = image;
    if (category !== undefined) updates.category = category;

    const product = Product.update(req.params.id, updates);
    res.json({
      message: 'Product updated successfully',
      product,
    });
  } catch (error) {
    if (error.message === 'Product not found') {
      return res.status(404).json({ error: error.message });
    }
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:id', authenticate, (req, res) => {
  try {
    Product.delete(req.params.id);
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    if (error.message === 'Product not found') {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to delete Product' });
  }
});

module.exports = router;
