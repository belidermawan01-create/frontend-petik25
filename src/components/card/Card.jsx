import "./Card.css";

function Card({ platinum, Gold, Silver }) {
  return (
    <div className="cardd">
      <div className="card">
        <h3>{platinum}</h3>
        <img src={Gold} alt={platinum} style={{ width: "100%" }} />
        <button className="btnn">{Silver}</button>
      </div>
    </div>
  );
}

export default Card;
