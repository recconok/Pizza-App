const mongoose = require('mongoose');
const Pizza = require('../models/pizza.model');
const Ingredient = require('../models/ingredient.model');
const pizzaData=require("../jsonFile/pizza.json")
const ingredientData = require('../jsonFile/ingredients.json');

const seedDatabase = async () => {
  try {
    await Pizza.deleteMany({});
    await Ingredient.deleteMany({});
    await Pizza.insertMany(pizzaData);
    await Ingredient.insertMany(ingredientData);
    console.log('Database seeded successfully!');
  } catch (err) {
    console.error('Error seeding database:', err);
  }
};

module.exports = { seedDatabase };