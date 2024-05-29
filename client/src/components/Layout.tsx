import React, { useEffect, useState } from 'react';
import {Link, Outlet} from "react-router-dom";
import { handleLogout } from "./WelcomeMessage.tsx";

const Layout: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const storedUsername = localStorage.getItem('firstName');
    setIsLoggedIn(!!storedUsername);
  }, []);

  const onLogout = () => {
    handleLogout();
    setIsLoggedIn(false);
  };

  return (
    <>
      <nav>
        <div className="topnav-logo"><Link to="/"><img src="/vite.svg" alt="logo"/></Link></div>
        <div className="topnav">
          <Link to="/products/men">Men</Link>
          <Link to="/products/women">Women</Link>
        </div>
        <div className="topnav">
          <div className="topnav-user-login">
          {!isLoggedIn && <Link to="/register">Login</Link>}
          </div>
          <div className="topnav-user-logout">
          {isLoggedIn && <button onClick={onLogout}>Logout</button>}
          </div>
          <div className="topnav-cart">
            <Link to="/cart">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                   className="cart-icon">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span className="cart-number" id="cart-number">0</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="margin-0-20"><Outlet /></div>

      <footer>
        <p>This is the footer</p>
      </footer>
    </>
  )
}

export default Layout;