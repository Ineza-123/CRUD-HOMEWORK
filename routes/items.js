const express = require('express');
const router = express.Router();
const Item = require('../models/Item');
const mongoose = require('mongoose');

// GET /items - Returns a list of all items
router.get('/', async (req, res, next) => {
  try {
    const items = await Item.find();
    res.status(200).json(items);
  } catch (error) {
    next(error);
  }
});

// GET /items/:id - Returns the details of a specific item by ID
router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Item not found' });
    }
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.status(200).json(item);
  } catch (error) {
    next(error);
  }
});

// POST /items - Creates a new item
router.post('/', async (req, res, next) => {
  try {
    const { name, description, price } = req.body;

    // Manual validation
    const errors = [];
    if (!name || typeof name !== 'string' || name.trim() === '') {
      errors.push('Name is required and must be a string');
    }
    if (price === undefined || typeof price !== 'number' || price < 0) {
      errors.push('Price is required and must be a non-negative number');
    }

    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    const newItem = new Item({ name, description, price });
    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    next(error);
  }
});

// PUT /items/:id - Updates an existing item
router.put('/:id', async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Item not found' });
    }

    const { name, description, price } = req.body;

    // Manual validation
    const errors = [];
    if (name !== undefined && (typeof name !== 'string' || name.trim() === '')) {
      errors.push('Name must be a non-empty string');
    }
    if (price !== undefined && (typeof price !== 'number' || price < 0)) {
      errors.push('Price must be a non-negative number');
    }

    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      { name, description, price },
      { new: true, runValidators: true }
    );

    if (!updatedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.status(200).json(updatedItem);
  } catch (error) {
    next(error);
  }
});

// DELETE /items/:id - Deletes an item
router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Item not found' });
    }

    const deletedItem = await Item.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
