import React from 'react'
import { NavLink } from 'react-router-dom';
import './Sidebar.css';
import petik from "../../assets/petik.png"
const Sidebar = () => {
  return (
    <div className='sidebar'>
      <div className="sidebar-logo">
        <img src={petik} alt="" />
        <h3>peTIK Niaga</h3>
      </div>
      <ul>
        <li>
          <NavLink to={"./dashboard"}>Dashboard</NavLink>
        </li>
        <li>
          <NavLink to={"./pesanan"}>Pesanan</NavLink>
        </li>
        <li>
          <NavLink to={"./produk"}>Produk</NavLink>
        </li>
        <li>
          <NavLink to={"./kategori"}>Kategori</NavLink>
        </li>
        <li>
          <NavLink to={"./pelanggan"}>Pelanggan</NavLink>
        </li>
        <li>
          <NavLink to={"./kartu"}>Kartu</NavLink>
        </li>
        <li>
          <NavLink to={"./users"}>User</NavLink>
        </li>
        <li>
          <NavLink to={"./history"}>History</NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
