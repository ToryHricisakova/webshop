import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import Layout from "./components/Layout.tsx";
import Home from "./pages/Home.tsx";
import Cart from "./pages/Cart.tsx";
import Products from "./pages/Products.tsx";
import Product from "./pages/Product.tsx";
import Register from "./pages/Register.tsx";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/products/:gender" element={<Products />} />
            <Route path="/product" element={<Product />} />
            <Route path="/register" element={<Register />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App