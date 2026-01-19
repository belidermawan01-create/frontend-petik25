import Navbar from "../Navbar/Navbar.jsx"
import { NavLink, useNavigate } from "react-router-dom"

const ErrorPage = () => {
    const navigate = useNavigate();
  return (
    <div>
      <h4>404 Halaman tidak ditemukan!</h4>
      <p>Oopps.... Halaman yng kamu cari tidak ada.</p>

      <NavLink to={"/"}>Home</NavLink>
      <button onClick={() => navigate(-1)}>Kembali</button>
    </div>
  )
}

export default ErrorPage;
