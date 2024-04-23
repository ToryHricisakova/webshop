import {Link, Outlet} from "react-router-dom";

function Layout() {
  return (
    <>
      <nav>
        <div className="topnav-logo"><img src="/vite.svg" alt="logo"/></div>
        <nav>
          <Link to="/">Home</Link>
        </nav>
        <div className="topnav-">
          <div className="topnav-cart">
            <Link to="/cart">
              <img className="cart-icon" src="/src/assets/shopping-cart.svg" alt="cart icon" />
              <span className="cart-number">0</span></Link>
          </div>
          <div className="topnav-user">
            <Link to="/login">Login</Link>
          </div>
        </div>
      </nav>

      <Outlet/>

      <footer>this is a footer</footer>
    </>
  )
}

export default Layout;