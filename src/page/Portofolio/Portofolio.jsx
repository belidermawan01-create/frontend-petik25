import "./Portofolio.css";

const Portofolio = () => {
  return (
    <section className="porto">
      <div className="porto-hero">
        <h1>My Portofolio</h1>
        <p>
          Kumpulan karya dan project yang pernah saya buat menggunakan
          React, CSS, dan teknologi modern.
        </p>
      </div>

      <div className="porto-grid">
        <div className="porto-card">
          <h3>Website Company Profile</h3>
          <p>React + CSS + Responsive Design</p>
          <button>Lihat Project</button>
        </div>

        <div className="porto-card">
          <h3>Blog Application</h3>
          <p>React Router + JSON Data</p>
          <button>Lihat Project</button>
        </div>

        <div className="porto-card">
          <h3>Landing Page</h3>
          <p>UI Modern + Animasi CSS</p>
          <button>Lihat Project</button>
        </div>
      </div>
    </section>
  );
};

export default Portofolio;
