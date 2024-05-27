import {useEffect, useState} from 'react'
import { Link } from 'react-router-dom';
import logo from '../assets/itu-logo.svg';


function NavigationBar() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    fetch('http://localhost:3000/users/1/cart', {
      method: 'GET',
      headers: {'Content-Type': 'application/json;charset=utf-8'}
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        console.log(data);
        setCartCount(data.length)
      })
  }, []);


  return (
    <nav>
      <div className="topnav-logo">
        <Link to="/">
          <img src={logo} alt="logo" />
        </Link>
      </div>
      <div className="topnav">
        <Link to="/products/men">Men</Link>
        <Link to="/products/women">Women</Link>
      </div>
      <div className="topnav">
        <div className="topnav-user">
          <Link to="/login">Login</Link>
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
            <span className="cart-number" id="cart-number">{cartCount}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavigationBar;