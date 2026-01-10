import heroImg from "../../assets/awan2.png";
import "./LandingPage.css";

function LandingPage({welcome, sapa}) {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>{welcome}</h1>
        <p>{sapa}</p>
      </div>

      <img style={{  maxWidth: '1200px' }} src={heroImg} alt="Landing" className="hero-img" />

      
    </section>
  );
}



export default LandingPage;
