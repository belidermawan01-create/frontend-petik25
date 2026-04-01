import React, { useState } from 'react';
import "./MyNavbar.css";
// Jika kamu punya react-icons, gunakan FiSearch. Jika tidak, bisa pakai emoji atau image.
import { FiSearch } from 'react-icons/fi'; 
import petik from "../../assets/petik.png"
const MyNavbar = ({ search, setSearch }) => {
    const [showDropdown, setShowDropdown] = useState(false);

    return (
        <nav className="my-navbar">
            <div className="search-container">
                <FiSearch className="search-icon" />
                <input 
                    type="text" 
                    name="search" 
                    id="search" 
                    placeholder="Search..."
                    value={search} 
                    onChange={(e) => setSearch(e.target.value)} 
                />
            </div>

            <div className="profile-section">
                <div className="nav-logo" onClick={() => setShowDropdown(!showDropdown)}>
                    <img style={{backgroundColor:"blue"}} src={petik} alt="User Logo" />
                </div>

                {/* Menu Dropdown */}
                {showDropdown && (
                    <ul className="dropdown-menu">
                        <li>Profile</li>
                        <li>Logout</li>
                    </ul>
                )}
            </div>
        </nav>
    );
};

export default MyNavbar;