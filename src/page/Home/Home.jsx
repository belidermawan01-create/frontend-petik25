import heroImg from "../../assets/awan2.png";
import "./Home.css"
const Home = () => {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1 className="typewriter">Welcome To Alkautsar</h1>
        <p>Improve Your Skills Here And Achieve Your Champion</p>
      </div>
      <img src={heroImg} alt="Landing" />
    </section>
  );
};

export default Home;
