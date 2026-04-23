// backend/routes/recipeRoutes.js
const express = require('express');
const router = express.Router();
const recipeController = require('../controllers/recipeController');
const { validateRecipe } = require('../middlewares/recipeMiddleware');

router.get('/', recipeController.getAllRecipes);
router.post('/', validateRecipe, recipeController.createRecipe);
router.delete('/:id', recipeController.deleteRecipe);

module.exports = router;