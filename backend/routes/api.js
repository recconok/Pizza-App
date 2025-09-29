const express = require('express');
const router = express.Router();
const Pizza = require('../models/pizza.model');
const Ingredient = require('../models/ingredient.model');

// Get all pizzas
router.get('/pizzas', async (req, res) => {
  try {
    const pizzas = await Pizza.find();
    res.json(pizzas);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Get all ingredients
router.get('/ingredients', async (req, res) => {
  try {
    const ingredients = await Ingredient.find();
    res.json(ingredients);
  } catch (err) {
    res.status(500).send(err);
  }
});

module.exports = router;