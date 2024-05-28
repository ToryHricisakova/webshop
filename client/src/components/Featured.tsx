import { useState, useEffect } from 'react';
import { Product } from "../types/Product"; // Imports interface for Product
import ProductCard from "./ProductCard";

function Featured() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Fetches products from server
  useEffect(() => {
    fetch('http://localhost:3000/products/categories/0', { // Featured products is category 0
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
        setProducts(data);
      })
      .catch(error => {
        setError(error.message);
      });
  }, []);
  if (error) { return <div>Error: {error}</div>; }

  return (
    <>
      { products.map(product => (
        <ProductCard key={product.id} product={ product } />
      ))}
    </>
  );
}

export default Featured;
