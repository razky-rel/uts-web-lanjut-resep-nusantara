const mysql = require('mysql2');

// Konfigurasi koneksi ke Laragon
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',      
    password: '',      
    database: 'db_resep_nusantara'
});

module.exports = pool.promise();