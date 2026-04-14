import React, { useEffect, useState } from 'react'
import Navbarrr from './Navbarrr'
import './HalamanUtama.css'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Footer from '../../components/Footer/Footer';

const HalamanUtama = () => {
    const navigate = useNavigate();
    const [kategori, setKategori] = useState([]);
    const [produk, setProduk] = useState([]);

    useEffect(() => {
    const getKategori = async () => {
    try {
      const res = await axios.get("https://apiniaga.psjpetik.my.id/api/v1/jenis-produk");
      const data = res.data.data.map((item) => item.nama);
      setKategori(["Semua", ...data]);
    } catch (error) {
      console.log(error);
    }
  };

  getKategori();
}, []);

    useEffect(() => {
  const getProduk = async () => {
    try {
      const res = await axios.get("https://apiniaga.psjpetik.my.id/api/v1/produk");
      setProduk(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  getProduk();
}, []);

  
  return (
    <div>
      <Navbarrr />
      <div style={{ textAlign:"center"}} className='banner-utama blue'>
        <h1> Belanja Mudah, Harga Terbaik</h1> 
        <p>Temukan berbagai produk berkualitas di PeTIK Niaga</p>
        <button className='btn-lihat'>Lihat Produk</button>
      </div>
    <div className="kategori-container">
      <h3>Kategori</h3>
    <div className="kategori">
      {kategori.map((kat, index) => (
      <button key={index} className="btn-kategori">
        <b>{kat}</b>
      </button>
      ))}
    </div>
   </div>
   <div className="produk-container">
  {produk.map((item) => (
    <div className="card-produk" key={item.id}>
      
      <img 
        src={item.url || "https://picsum.photos/300/200"} 
        alt={item.nama_barang} 
      />

      <div className="card-body">
        <small className="kategori-text">Umum</small>
        <h4>{item.nama_barang}</h4>
        <p>Stok: {item.stok}</p>
        <h3>Rp {item.harga.toLocaleString()}</h3>

        <div className="btn-group">
          <button className="btn-outline">+ Keranjang</button>
          <button className="btn-primary" onClick={() => navigate("/pembayaran", { state: item })}>Beli</button>
        </div>
      </div>

    </div>
  ))}
</div>
<Footer />
</div>
  )
}

export default HalamanUtama
