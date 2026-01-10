import "./Card.css"
import heroImg from "../../assets/jokowi.png";
import heroImgg from "../../assets/raja1.png";

function Card({platinum, Gold, Silver, p, button, $0, $150, $180, month}) {
    return (
       <div className="cardd">

       <div style={{marginRight: '100px'}} className="card">
        <div className="card-header">
          < >{platinum}</>
          <p><b style={{fontSize: "40px"}}>{$0}</b><small>{month}</small></p>
        </div>
        <div className="card-body">
         <img style={{  maxWidth: '190px' }} src={heroImg} alt="Landing" className="hero-imgg" />
          
          <button style={{fontFamily:'sans-serif'}} className="btnn">Wakil Mudir</button>
        </div>
      </div>

      <div style={{marginRight: '100px'}} className="card" >
        <div className="card-headerr" >
          <>{Gold}</>
          <p><b style={{fontSize: "40px"}}>{$150}</b><small>{month}</small></p>
        </div>
        <div className="card-body">
          <img style={{  maxWidth: '230px',marginTop:"10px" }} src={heroImgg} alt="Landing" className="hero-imgg" />
          <button style={{color: 'white', fontFamily:'sans-serif'}} className="btn">Mudir Ma`had</button>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <>{Silver}</>
          <p><b style={{fontSize: "40px"}}>{$180}</b><small>{month}</small></p>
        </div>
        <div className="card-body">
         <img style={{  maxWidth: '190px', }} src={heroImg} alt="Landing" className="hero-imgg" />
          <button style={{ fontFamily:'sans-serif'}}  className="btnn">Sekertaris Mudir</button>
        </div>
      </div>

    </div>

    )
}

export default Card;