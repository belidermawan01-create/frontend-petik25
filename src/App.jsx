import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/header/Navbar.jsx";
import Footer from "./components/footer/Footer.jsx";
import Card from "./components/card/Card.jsx";

import Home from "./page/Home/Home.jsx";
import Blogs from "./page/Blogs/Blogs.jsx";
import DetailBlog from "./page/DetailBlog/DetailBlog.jsx";
import Portofolio from "./page/Portofolio/Portofolio.jsx";
import ErrorPage from "./page/ErrorPage/ErrorPage.jsx";

import posts from "../posts.json"

function App() {
  const [search, setSearch] = useState("");

  const saring = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.jabatan.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar search={search} setSearch={setSearch} total={saring.length} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <div className="card-container" style={{
                display: "flex",
                gap: "20px",
                flexWrap: "wrap",
                justifyContent: "center",
                marginTop: "20px"
              }}>
                {saring.map((post, index) => (
                  <Card
                    key={index}
                    platinum={post.title}
                    Gold={post.img}
                    Silver={post.jabatan}
                  />
                ))}
              </div>
            </>
          }
        />

        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:id" element={<DetailBlog />} />
        <Route path="/portofolio" element={<Portofolio />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>

      <Footer ftr1="© 2026 Nama Perusahaan Anda. Hak Cipta Dilindungi." />
    </>
  );
}

export default App;
