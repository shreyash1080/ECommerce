import { Link, useNavigate } from 'react-router-dom';
import '../Components/Styles/navbar.css';
import type { RootState } from "../ReduxStore/store";
import { useSelector } from "react-redux";
export default function Navbar() {
  function removeToken() {
    localStorage.removeItem('token');
  }
  const navigate = useNavigate();
const handleCartClick = () =>{
navigate('/cart');
}
const cartItems = useSelector((state: RootState) => state.persistedCartReducer.cartReducer.items);

  return (
    <nav className="navbar">
      {/* All list items are now direct children of the ul */}
      <ul className="navbar-items">
        {/* Left Side */}
        <li><a href="/">ECommerce App</a></li>
        <li className='search-item'>
          <img width="24" height="24" src="https://img.icons8.com/ios-glyphs/30/search--v1.png" alt="search" />
          <input type="text" placeholder="Search for Products, Brands and More" />
        </li>

        {/* Right Side Items */}
        <li className="cart-item" onClick={handleCartClick}>
  <div className={`cart-icon-wrapper ${cartItems.length > 0 ? "animate" : ""}`}>
    <img
      width="24"
      height="24"
      src="https://img.icons8.com/material-outlined/24/shopping-cart--v1.png"
      alt="shopping-cart"
    />
    {cartItems.length > 0 && <span className="cart-count">{cartItems.length}</span>}
  </div>
  <a href="/Cart">Cart</a>
</li>

        <li className='profile-item'><Link to="/login">Profile</Link></li>
        <li onClick={removeToken}><Link to="/login">Logout</Link></li>
      </ul>
    </nav>
  );
}
