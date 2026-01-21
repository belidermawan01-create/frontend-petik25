import { Link } from "react-router-dom";
import heroImgg from "../../assets/react.svg";
import "./Navbar.css";

const Navbar = ({ search, setSearch, total }) => {
  return (
    <header className="header">
      <img className="logo-img" src={heroImgg} alt="Logo" />

      <input
        type="text"
        placeholder="Cari nama / jabatan..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      

      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/blogs">Blogs</Link>
        <Link to="/portofolio">Portofolio</Link>
        <button className="bb">Login</button>
      </nav>
    </header>
  );
};

export default Navbar;
