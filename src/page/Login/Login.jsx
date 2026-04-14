import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // ✅ LOGIN BIASA
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post(
        `${import.meta.env.VITE_API_URL}/login`,
        { username, password }
      );

      const token = response.data.token;
      localStorage.setItem("token", token);

      const decoded = jwtDecode(token);

      // ✅ SIMPAN USER
      localStorage.setItem(
        "user",
        JSON.stringify({
          userId: decoded.userId,
          username: decoded.username,
          role: decoded.role,
        })
      );

      if (decoded.role === "pelanggan") {
        navigate("/");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error?.response);
    }
  };

  // ✅ AUTO REDIRECT JIKA SUDAH LOGIN
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
        const decoded = jwtDecode(token);

        if (decoded.role === "pelanggan") {
          navigate("/", { replace: true });
        } else {
          navigate("/dashboard", { replace: true });
        }
      } catch (err) {
        console.log("Token invalid");
      }
    }
  }, []);

  // ✅ LOGIN GOOGLE
  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const decodeGoogle = jwtDecode(credentialResponse.credential);

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/login/google`,
        { token: credentialResponse.credential }
      );

      const token = response.data.token;
      const decoded = jwtDecode(token);

      localStorage.setItem("token", token);

      // ✅ SIMPAN USER GOOGLE
      localStorage.setItem(
        "user",
        JSON.stringify({
          userId: decoded.userId,
          username: decoded.username,
          nama: decodeGoogle.name,
          email: decodeGoogle.email,
          picture: decodeGoogle.picture,
        })
      );

      if (decoded.role === "pelanggan") {
        navigate("/");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error?.response);
    }
  };

  const handleGoogleError = () => {
    console.log("Login Google gagal");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <NavLink>
            <div className="login-logo-icoon"></div>
          </NavLink>
          <h2>PeTIK Niaga</h2>
          <p>Login</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="login-form">
        <div className="login-field">
          <label>Username</label>
          <input
            type="text"
            placeholder="Masukan username"
            onChange={(e) => setUsername(e.target.value)}
            value={username}
            required
            autoFocus
          />
        </div>

        <div className="login-field">
          <label>Password</label>
          <input
            type="password"
            placeholder="Masukan password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            required
          />
        </div>

        <button type="submit" className="btn-login">
          Masuk
        </button>

        <div style={{ margin: "10px 0" }}>
          <span>Atau masuk dengan Google</span>
        </div>

        {/* ✅ GOOGLE LOGIN */}
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={handleGoogleError}
        />
      </form>
    </div>
  );
};

export default Login;