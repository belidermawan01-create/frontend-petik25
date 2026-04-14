import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Pembayaran.css";
import axiosInstance from "../../utils/axiosInstance";

const Pembayaran = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const product = location.state;

  const [qty, setQty] = useState(1);
  const [pelanggan, setPelanggan] = useState(null);

  const userLogin = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const getPelanggan = async () => {
      try {
        const res = await axiosInstance.get(
          "https://apiniaga.psjpetik.my.id/api/v1/pelanggan"
        );

        const data = res.data.data;

        const findPelanggan = data.find(
          (item) => item.user_id === userLogin?.userId
        );

        setPelanggan(findPelanggan);
      } catch (error) {
        console.log(error);
      }
    };

    if (userLogin) {
      getPelanggan();
    }
  }, []);

  if (!product) {
    return <h3>Data produk tidak ditemukan</h3>;
  }

  const total = product.harga * qty;

  return (
    <div className="container-checkout">

      <div className="header">
        <button onClick={() => navigate(-1)}>← Kembali</button>
        <h2>Checkout</h2>
      </div>

      <div className="step">
        <div className="active" data-step="1">Informasi</div>
        <div data-step="2">Pembayaran</div>
        <div data-step="3">Selesai</div>
      </div>

      <div className="content">

        <div className="left">
          <h3>Detail Produk</h3>
          <div className="card">
            <img
              src={product.url || "https://picsum.photos/100"}
              alt=""
            />
            <div>
              <small>Alat Tulis</small>
              <h4>{product.nama_barang}</h4>
              <h3>Rp {product.harga.toLocaleString("id-ID")}</h3>
              <p>Stok: {product.stok}</p>
            </div>
          </div>
        </div>

        <div className="right">
          <h3>Informasi Pembelian</h3>

            <p style={{color:"#1e73be"}}>Pembeli</p>
          <div className="box">

            

            <h4>{pelanggan?.nama || "Guest"}</h4>
            <small>{pelanggan?.no_hp || "-"}</small>
          </div>

              <h3>Jumlah</h3>
          <div className="quantity-wrapper">
          <button  className="qty-btn" onClick={() => setQty(prev => Math.max(1, prev - 1))}>
            -
           </button>
           <input type="number"  className="qty-input" value={qty} min="1"  onChange={(e) => {
      const value = parseInt(e.target.value);
      setQty(isNaN(value) || value < 1 ? 1 : value);
    }}
  />
  
  <button 
    className="qty-btn" 
    onClick={() => setQty(prev => prev + 1)}
  >
    +
  </button>
</div>
          <div className="summary">
            <p>Harga satuan: Rp {product.harga.toLocaleString("id-ID")}</p>
            <p>Jumlah: {qty}</p>
            <h3>Total: Rp {total.toLocaleString("id-ID")}</h3>
          </div>

          <button className="btn-bayar">
            Lanjut ke Pembayaran →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pembayaran;