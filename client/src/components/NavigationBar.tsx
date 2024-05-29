import { Link } from "react-router-dom";
import logo from "../assets/itu-logo.svg";
import DarkMode from "./DarkMode.tsx";
import {useEffect, useState } from 'react'
import { useCartNumber } from './CartContext';
import { handleLogout } from "./WelcomeMessage.tsx";

function NavigationBar() {
  const { cartNumber, updateCartNumber } = useCartNumber();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Initial fetch when component mounts
  useEffect(() => {
    updateCartNumber();
  }, [updateCartNumber]);

  useEffect(() => {
    const storedFirstName = localStorage.getItem('firstName');
    setIsLoggedIn(!!storedFirstName);
  }, []);

  const onLogout = () => {
    handleLogout();
    setIsLoggedIn(false);
  };


  return (
    <nav>
      <div className="topnav-logo">
        <Link to="/" style={{display: 'flex', gap: '20px', alignItems: 'center'}}>
          <img src={logo} alt="logo" />
          <h3 className="navbar-brand">ITU STYLE</h3>
        </Link>
      </div>
      <div className="topnav">
        <Link className="topnav-link" to="/products?gender=Male">Men</Link>
        <Link className="topnav-link" to="/products?gender=Female">Women</Link>
      </div>
      <div className="topnav">
        <DarkMode />
        <div className="topnav-user-login">
          {!isLoggedIn && <Link to="/register">Login</Link>}
          </div>
        <div className="topnav-user-logout">
          {isLoggedIn && <button onClick={onLogout}>Logout</button>}
          </div>
        <div className="topnav-cart">
          <Link to="/cart">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="cart-icon"
            >
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span className="cart-number" id="cart-number">{cartNumber}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default NavigationBar;