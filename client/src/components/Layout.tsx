import { Link, Outlet } from "react-router-dom";
import CategoryList from "./CategoryList.tsx";
import footerLogo from '../assets/itu-logo-white.svg';
import NavigationBar from "./NavigationBar.tsx";

function Layout() {
  return (
    <>
      <NavigationBar /> 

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
