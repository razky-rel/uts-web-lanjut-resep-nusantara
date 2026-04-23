import React, { useState, useEffect } from 'react';
import axios from 'axios';
import RecipeModal from './components/RecipeModal';
import RecipeCard from './components/RecipeCard';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [resep, setResep] = useState([]);
  
  // State untuk Filter dan paginasi
  const [filterKategori, setFilterKategori] = useState('');
  const [filterKesulitan, setFilterKesulitan] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const getResep = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/resep');
      setResep(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { getResep(); }, []);

  // Logika Filter Dinamis
  const filteredData = resep.filter(item => {
    return (filterKategori === '' || item.kategori === filterKategori) &&
           (filterKesulitan === '' || item.kesulitan === filterKesulitan);
  });

  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;
  const currentItems = filteredData.slice(firstIndex, lastIndex);

  return (
    <div className="container">
      <header style={{ textAlign: 'center', padding: '2rem' }}>
        <h1>Resep Nusantara Digital</h1>
        <button className="btn-main" onClick={() => setIsModalOpen(true)}>+ Tambah Resep</button>
        
        {/* Dropdown Filter */}
        <div style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <select onChange={(e) => { 
              setFilterKategori(e.target.value); 
              setCurrentPage(1); 
            }}>
            <option value="">Semua Kategori</option>
            <option value="Makanan Utama">Makanan Utama</option>
            <option value="Cemilan">Cemilan</option>
            <option value="Minuman">Minuman</option>
          </select>

          <select onChange={(e) => { 
              setFilterKesulitan(e.target.value); 
              setCurrentPage(1); 
            }}>
            <option value="">Semua Kesulitan</option>
            <option value="Mudah">Mudah</option>
            <option value="Sedang">Sedang</option>
            <option value="Sulit">Sulit</option>
          </select>
        </div>
      </header>

      <main className="recipe-grid">
        {currentItems.map(item => (
          <RecipeCard key={item.id} recipe={item} onRefresh={getResep} />
        ))}
      </main>
      
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', marginTop: '30px', paddingBottom: '30px' }}>
          <button 
            disabled={currentPage === 1} 
            onClick={() => setCurrentPage(prev => prev - 1)}
            style={{ padding: '8px 16px', cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
          >
          Prev
          </button>
  
          <span style={{ fontWeight: 'bold' }}>Halaman {currentPage}</span>
            <button 
              disabled={lastIndex >= filteredData.length} 
              onClick={() => setCurrentPage(prev => prev + 1)}
              style={{ padding: '8px 16px', cursor: lastIndex >= filteredData.length ? 'not-allowed' : 'pointer' }}
            >
            Next
            </button>
      </div>

      <RecipeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onRefresh={getResep} />
    </div>
  );
}

export default App;