import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import Layout from "./components/Layout.tsx";
import Home from "./pages/Home.tsx";
import Cart from "./pages/Cart.tsx";
import Products from "./pages/Products.tsx";
import Product from "./pages/Product.tsx";


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/cart" element={<Cart />} />

            <Route path="/products/:gender" element={<Products />} />
            <Route path="/products/:gender/:category" element={<Products />} />
            <Route path="/product/:product" element={<Product />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App