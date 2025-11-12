import { useSelector } from "react-redux";
import "./AddToCard.css";
import { Link } from "react-router-dom";


export function AddToCard() {
    const cardSelector=useSelector((state)=>state.card.items);
    console.log(cardSelector);
    
    return(
         <div className="icons">
        <div className="cart">
         <Link to="/card">
         <img src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png" alt="cart" />
          <span className="cart-count">{cardSelector.length}</span></Link>
        </div>
      </div>
    )
}