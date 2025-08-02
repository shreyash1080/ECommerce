import '../Components/Styles/navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <ul className="navbar-items">
        <li><a href="/">ECommerce App</a></li>
        <li className='search-item'> 
        <img width="24" height="24" src="https://img.icons8.com/ios-glyphs/30/search--v1.png" alt="search" />
        <input type="text" placeholder="Search for Products, Brands and More" />
       </li>
        <li className="rightnavbar">
          <li className="cart-item">
  <img width="24" height="24" src="https://img.icons8.com/material-outlined/24/shopping-cart--v1.png" alt="shopping-cart" />
  <a href="/home">Cart</a>
</li>
          <span>abc</span>
          <span>Profile</span>
        </li>
      </ul>
    </nav>
  );
}
