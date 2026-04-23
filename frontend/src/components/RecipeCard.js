import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import axios from 'axios';

const RecipeCard = ({ recipe, onRefresh }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // ubah data DB string jadi array
  const bahan = JSON.parse(recipe.bahan);
  const langkah = JSON.parse(recipe.langkah);

  // Fungsi Hapus
  const handleDelete = async () => {
    if (window.confirm(`Yakin mau menghapus resep "${recipe.judul}"?`)) {
      try {
        await axios.delete(`http://localhost:5000/api/resep/${recipe.id}`);
        alert("Resep terhapus!");
        onRefresh(); 
      } catch (err) {
        alert("Gagal menghapus resep");
      }
    }
  };

  return (
    <div className="recipe-card" style={{ alignSelf: 'start', position: 'relative' }}>
      <button 
        onClick={handleDelete}
        style={{ position: 'absolute', top: '10px', right: '10px', color: '#ff4d4d', border: 'none', background: 'none', cursor: 'pointer' }}
      >
        <Trash2 size={18} />
      </button>

      <div className="card-header">
        <h3 style={{ marginRight: '25px' }}>{recipe.judul}</h3>
        <span className={`badge ${recipe.kesulitan.toLowerCase()}`}>{recipe.kesulitan}</span>
      </div>
      
    
      <p className="category"> {recipe.kategori}</p>
      
      <button className="collapse-btn" onClick={() => setIsExpanded(!isExpanded)}>
        {isExpanded ? "Tutup Resep" : "Lihat Detail"} 
        {isExpanded ? <ChevronUp size={18}/> : <ChevronDown size={18}/>}
      </button>

      
      <div className={`accordion-content ${isExpanded ? 'expanded' : ''}`}>
        <h4>Bahan-bahan:</h4>
        <ul>
          {bahan.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
        <h4>Langkah-langkah:</h4>
        <ol>
          {langkah.map((item, index) => <li key={index}>{item}</li>)}
        </ol>
      </div>
    </div>
  );
};

export default RecipeCard;