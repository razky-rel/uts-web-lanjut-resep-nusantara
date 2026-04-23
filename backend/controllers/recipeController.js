const db = require('../config/db');

// Mengambil semua resep (GET)
exports.getAllRecipes = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM recipes');
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({ message: "Gagal ambil data", error: error.message });
    }
};

// Menambah resep baru (POST)
exports.createRecipe = async (req, res) => {
    try {
        const { judul, kategori, kesulitan, bahan, langkah } = req.body;
        
        // ubah array jadi string karna mysql gak bisa simpan array
        const bahanString = JSON.stringify(bahan);
        const langkahString = JSON.stringify(langkah);

        const sql = 'INSERT INTO recipes (judul, kategori, kesulitan, bahan, langkah) VALUES (?, ?, ?, ?, ?)';
        await db.query(sql, [judul, kategori, kesulitan, bahanString, langkahString]);

        res.status(201).json({ message: "Resep berhasil ditambahkan!" });
    } catch (error) {
        res.status(500).json({ message: "Gagal simpan resep", error: error.message });
    }
};

// Menghapus resep (DELETE)
exports.deleteRecipe = async (req, res) => {
    try {
        const { id } = req.params; // 
        await db.query('DELETE FROM recipes WHERE id = ?', [id]);
        res.status(200).json({ message: "Resep berhasil dihapus!" });
    } catch (error) {
        res.status(500).json({ message: "Gagal hapus resep", error: error.message });
    }
};