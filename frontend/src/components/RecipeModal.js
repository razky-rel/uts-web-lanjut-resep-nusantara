import React, { useState } from 'react';
import { Plus, Trash, X } from 'lucide-react';
import axios from 'axios';

const RecipeModal = ({ isOpen, onClose, onRefresh }) => {
  // State buat form
  const [judul, setJudul] = useState('');
  const [kategori, setKategori] = useState('Makanan Utama');
  const [kesulitan, setKesulitan] = useState('Mudah');
  const [bahan, setBahan] = useState(['']); // Array bahan
  const [langkah, setLangkah] = useState(['']); // Array langkah

  if (!isOpen) return null;

  // Fungsi tambah field bahan dan langkah 
  const addField = (type) => {
    if (type === 'bahan') setBahan([...bahan, '']);
    else setLangkah([...langkah, '']);
  };

  // Fungsi hapus field
  const removeField = (index, type) => {
    if (type === 'bahan') {
        const newBahan = bahan.filter((_, i) => i !== index);
        setBahan(newBahan);
    } else {
        const newLangkah = langkah.filter((_, i) => i !== index);
        setLangkah(newLangkah);
    }
  };

  // Fungsi handle perubahan input dynamic
  const handleChange = (index, value, type) => {
    if (type === 'bahan') {
      const newBahan = [...bahan];
      newBahan[index] = value;
      setBahan(newBahan);
    } else {
      const newLangkah = [...langkah];
      newLangkah[index] = value;
      setLangkah(newLangkah);
    }
  };

  const resetForm = () => {
    setJudul('');
    setKategori('Makanan Utama');
    setKesulitan('Mudah');
    setBahan(['']);
    setLangkah(['']);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validasi dan konfirmasi
    if (bahan.filter(b => b !== '').length === 0 || langkah.filter(l => l !== '').length === 0) {
        alert("Minimal harus ada 1 bahan dan 1 langkah!");
        return;
    }

    if (!window.confirm("Yakin ingin menambah resep ini?")) return;

    try {
      await axios.post('http://localhost:5000/api/resep', {
        judul, kategori, kesulitan, 
        bahan: bahan.filter(b => b !== ''), 
        langkah: langkah.filter(l => l !== '')
      });
      alert("Resep berhasil ditambah!");
      resetForm();
      onRefresh(); 
      onClose();   
    } catch (err) {
      alert("Gagal menambah resep");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Tambah Resep Baru</h2>
          <button onClick={onClose}><X /></button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <input placeholder="Judul Resep" value={judul} onChange={(e) => setJudul(e.target.value)} required />
          
            {/* Input Pilihan Kategori dan Kesulitan */}
            <div style={{ display: 'flex', gap: '10px' }}>
                 <select value={kategori} onChange={(e) => setKategori(e.target.value)}>
                    <option value="Makanan Utama"> Makanan Utama</option>
                    <option value="Cemilan">Cemilan</option>
                    <option value="Minuman">Minuman</option>
                 </select>

                <select value={kesulitan} onChange={(e) => setKesulitan(e.target.value)}>
                    <option value="Mudah">Mudah</option>
                    <option value="Sedang">Sedang</option>
                    <option value="Sulit">Sulit</option>
                </select>
            </div>


          <div className="form-group">
            <label>Bahan-bahan:</label>
            {bahan.map((b, index) => (
              <div key={index} className="dynamic-input">
                <input value={b} onChange={(e) => handleChange(index, e.target.value, 'bahan')} placeholder={`Bahan ke-${index+1}`} />
                <button type="button" onClick={() => removeField(index, 'bahan')}><Trash size={16}/></button>
              </div>
            ))}
            <button type="button" onClick={() => addField('bahan')} className="btn-add"><Plus size={16}/> Tambah Bahan</button>
          </div>

          <div className="form-group">
            <label>Langkah-langkah:</label>
            {langkah.map((l, index) => (
              <div key={index} className="dynamic-input">
                <input value={l} onChange={(e) => handleChange(index, e.target.value, 'langkah')} placeholder={`Langkah ke-${index+1}`} />
                <button type="button" onClick={() => removeField(index, 'langkah')}><Trash size={16}/></button>
              </div>
            ))}
            <button type="button" onClick={() => addField('langkah')} className="btn-add"><Plus size={16}/> Tambah Langkah</button>
          </div>

          <button type="submit" className="btn-submit">Simpan Resep</button>
        </form>
      </div>
    </div>
  );
};

export default RecipeModal;