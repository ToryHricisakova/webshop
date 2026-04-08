import { Link, Outlet } from "react-router-dom";
import footerLogo from '../assets/itu-logo-white.svg';
import NavigationBar from "./NavigationBar.tsx";
import CategoryList from "./CategoryList";

export default function Layout() {
  return (
    <>
      <NavigationBar /> 

      <div className="content margin-20-20">
        <Outlet />
      </div>

      <footer>
        <div className="footer-nav">
          <div>
            <Link className="footer-link" to="/products?gender=Male">Men</Link>
            <CategoryList gender="Male"/>
          </div>
          <div>
            <Link className="footer-link" to="/products?gender=Female">Women</Link>
            <CategoryList gender="Female"/>
          </div>
        </div>
        <div className="footer-right">
          <Link to="/">
            <img className="footer-logo" src={footerLogo} alt="logo" />
          </Link>
          <p style={{ textAlign: "right" }}>
            ITU styles
            <br />
            Rued Langgaards Vej 7, 2300 Copenhagen
            <br />
            Denmark
          </p>
        </div>
      </footer>
    </>
  );
}
