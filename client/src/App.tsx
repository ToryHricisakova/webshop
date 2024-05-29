import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import Layout from "./components/Layout.tsx";
import Home from "./pages/Home.tsx";
import Cart from "./pages/Cart.tsx";
import Products from "./pages/Products.tsx";
import Product from "./pages/Product.tsx";
import Register from "./pages/Register.tsx";
import { CartNumberProvider } from "./components/CartContext"


function App() {
  return (
    <>
      <CartNumberProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/products" element={<Products />} />
              <Route path="/product/:productId" element={<Product />} />
              <Route path="/register" element={<Register />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </CartNumberProvider>
    </>
  )
}

export default App