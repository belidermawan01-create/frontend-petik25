import React from "react";
import heroImgg from "../../assets/react.svg";
import "./Navbar.css"

const Navbar = ( { AlKautsar, Home, About, Portofolio, Contact, login}) => {
    return(
        <header  className="header">
            <a href="/" className="logo">
            <img style={{  Width: '1000px' }}  src={heroImgg} alt="Landing" className="logo-img" />
            </a>
            <nav className="navbar">
                <a href="/">{Home}</a>
                <a href="/">{About}</a>
                <a href="/">{Portofolio}</a>
                <a href="/">{Contact}</a>
                <a href="">
                </a>
                    <button className="bb" style={{color:'black', background:'white'}}>{login}</button>
            </nav>
        </header>
    )
}

export default Navbar;