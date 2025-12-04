const express = require('express');
const Tshirt = require('../models/Tshirt');
const authenticate = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticate, (req, res) => {
  try {
    const { name, description, price, imageUrl } = req.body;

    const tshirt = Tshirt.create(name, description, price, imageUrl);
    res.status(201).json({
      message: 'T-shirt created successfully',
      tshirt,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/', (req, res) => {
  try {
    const tshirts = Tshirt.getAll();
    res.json({
      count: tshirts.length,
      tshirts,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch t-shirts' });
  }
});

router.get('/:id', (req, res) => {
  try {
    const tshirt = Tshirt.getById(req.params.id);
    res.json({ tshirt });
  } catch (error) {
    if (error.message === 'T-shirt not found') {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to fetch t-shirt' });
  }
});

router.put('/:id', authenticate, (req, res) => {
  try {
    const { name, description, price, imageUrl } = req.body;
    const updates = {};

    if (name !== undefined) updates.name = name;
    if (description !== undefined) updates.description = description;
    if (price !== undefined) updates.price = price;
    if (imageUrl !== undefined) updates.imageUrl = imageUrl;

    const tshirt = Tshirt.update(req.params.id, updates);
    res.json({
      message: 'T-shirt updated successfully',
      tshirt,
    });
  } catch (error) {
    if (error.message === 'T-shirt not found') {
      return res.status(404).json({ error: error.message });
    }
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:id', authenticate, (req, res) => {
  try {
    Tshirt.delete(req.params.id);
    res.json({ message: 'T-shirt deleted successfully' });
  } catch (error) {
    if (error.message === 'T-shirt not found') {
      return res.status(404).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to delete t-shirt' });
  }
});

module.exports = router;
