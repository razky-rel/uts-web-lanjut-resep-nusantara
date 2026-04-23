// backend/server.js
const express = require('express');
const cors = require('cors');
const recipeRoutes = require('./routes/recipeRoutes');

const app = express();
const PORT = 5000;

app.use(cors()); 
app.use(express.json()); 


app.use('/api/resep', recipeRoutes);

app.listen(PORT, () => {
    console.log(`Server jalan di http://localhost:${PORT}`);
});