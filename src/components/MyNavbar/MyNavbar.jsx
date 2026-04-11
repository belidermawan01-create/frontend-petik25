import {jwtDecode} from "jwt-decode"
import React, { useEffect, useState } from 'react';
import "./MyNavbar.css";
import { FiSearch } from 'react-icons/fi'; 
import petik from "../../assets/petik.png"
import { useNavigate } from 'react-router-dom';
const MyNavbar = ({ search, setSearch }) => {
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

                {/*Dropdown */}
                {showDropdown && (
                    <ul className="dropdown-menu">
                        <li style={{color:"dark"}}>Haii "{username}"</li>
                        <li>Profile</li>
                        <li>
                            <button className="logout" onClick={handleLogout}>Logout</button>
                        </li>
                    </ul>
                )}
            </div>
        </nav>
    );
};

export default MyNavbar;