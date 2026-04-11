import {jwtDecode} from "jwt-decode"
import React, { useEffect, useState } from 'react';
import "./Navbarrr.css";
import { FiSearch } from 'react-icons/fi'; 
import petik from "../../assets/petik.png"
import { useNavigate } from 'react-router-dom';
const Navbarrr = ({ search, setSearch }) => {
    const [showDropdown, setShowDropdown] = useState(false);
    const navigate = useNavigate();

    const [username, setUsername] = useState("");

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login")
    }

    const getUserLogin = () => {
        try {
            const token = localStorage.getItem("token");
            const decoded = jwtDecode(token);
            setUsername(decoded.username)
            console.log(decoded);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getUserLogin();
    }, [])
    return (
        <nav className="my-navbar">
            <div className="nav-left">
                <h2 style={{background:"#0081cc",color:"white",padding:"5px 15px 5px 15px",borderRadius:"10px"}}>P</h2>
            <h3 className="logo" >
             PeTIK Niaga
            </h3>
                <ul className="nav-menu">
                  <li>Beranda</li>
                  <li>Produk</li>
                  <li>Tentang</li>
                  <li>Kontak</li>
                </ul>
            </div>
            <div className="search-container">
                <FiSearch className="search-icon" />
                <input 
                    type="text" 
                    name="search" 
                    id="search" 
                    placeholder="Cari produk..."
                    value={search} 
                    onChange={(e) => setSearch(e.target.value)} 
                />
            </div>

            <div className="profile-section">
                    <ul className="logout">
                        <li style={{marginRight:"15px",fontSize:"20px"}}> 🛒</li>
                        <li>
                            <button className="logout" onClick={handleLogout}>Logout</button>
                        </li>
                    </ul>
            </div>
        </nav>
    );
};

export default Navbarrr;