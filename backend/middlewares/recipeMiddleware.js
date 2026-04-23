// backend/middlewares/recipeMiddleware.js
const validateRecipe = (req, res, next) => {
    const { bahan, langkah } = req.body;

    // mengecek apakah bahan dan langkah itu array dan ada isinya
    if (!bahan || !Array.isArray(bahan) || bahan.length === 0) {
        return res.status(400).json({ message: "Minimal harus ada 1 bahan!" });
    }
    if (!langkah || !Array.isArray(langkah) || langkah.length === 0) {
        return res.status(400).json({ message: "Minimal harus ada 1 langkah!" });
    }

    next(); // 
};

module.exports = { validateRecipe };