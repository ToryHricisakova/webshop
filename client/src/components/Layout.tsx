import { Link, Outlet } from "react-router-dom";
import CategoryList from "./CategoryList.tsx";
import logo from '../assets/itu-logo.svg';
import footerLogo from '../assets/itu-logo-white.svg';

function Layout() {
  return (
    <>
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
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="cart-icon"
              >
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span className="cart-number" id="cart-number">0</span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="full-height margin-0-20">
        <Outlet />
      </div>

      <footer>
        <div className="footer-nav">
          <Link to="/products/men">Men</Link>
          <div className="indent">
            <CategoryList gender="men" />
          </div>
          <Link to="/products/women">Women</Link>
          <div className="indent">
            <CategoryList gender="women" />
          </div>
        </div>
        <div className="footer-right">
          <Link to="/">
            <img className="footer-logo" src={footerLogo} alt="logo" />
          </Link>
          <p style={{ textAlign: "right" }}>
            ITU styles
            <br />
            Some address 22
            <br />
            Denmark
          </p>
        </div>
      </footer>
    </>
  );
}

export default Layout;
