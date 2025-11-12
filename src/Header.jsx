import { Link } from "react-router-dom";
import "./Header.css";
import { AddToCard } from "./AddToCard";


function Header() {
  return (
    <>
    <header className="header">
      <div className="logo">MyShop</div>

      <nav className="nav">
       <ul>
        <li className="li"><Link to="/">Home</Link></li>
       </ul>
      </nav>
      <AddToCard/>
    </header>
    
    </>
  );
}

export default Header;
