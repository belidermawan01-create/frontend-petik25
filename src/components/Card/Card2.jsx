import "./Card2.css"
const Card2 = ({title, price, benefit1, benefit2, benefit3, benefit4, isPopular= false,}) => {
    return(
        <div className={`card2 ${isPopular ? "card2-popular" : ""}`}>
            <div className={`card-header2 ${isPopular ? "card2-popular" : ""}`}>
                <h3>
                    {title} {" "}
                    <span className={`${isPopular ? "card2-popular" : ""}`}>
                        {isPopular ? "Popular" : ""}
                    </span>
                </h3>
                <h1>Rp{price} <small>/month</small></h1>
            </div>
            <div className="card-body2">
                <ul>
                    <li>{benefit1}</li>
                    <li>{benefit2}</li>
                    <li>{benefit3}</li>
                    <li>{benefit4}</li>
                </ul>
                <button className={`btn2 ${isPopular ? "btn2-popular" : " "}`}>Purchase Plan</button>
            </div>
        </div>
    )
}

export default Card2;