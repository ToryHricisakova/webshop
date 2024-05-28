import { useState, useEffect } from 'react';
import { Product } from "../types/Product"; // Imports interface for Product
import ProductCard from "./ProductCard";

function ProductsFilter({ gender, categoryId }: { gender: string | null , categoryId: number | null } ) {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);

  let fetchQuery =  `http://localhost:3000/products/`;
  if (gender) fetchQuery += `gender/${gender}`;
  if (gender && categoryId) fetchQuery += `/`;
  if (categoryId) fetchQuery += `categories/${categoryId}`;

  console.log(gender, categoryId)
  console.log(fetchQuery)

  // Fetches products from server
  useEffect(() => {
    fetch(`${fetchQuery}`, {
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
  }, [gender, categoryId]);
  if (error) { return <div>Error: {error}</div>; }

  return (
    <>
      { products.map(product => (
        <ProductCard key={product.id} product={ product } />
      ))}
    </>
  );
}

export default ProductsFilter;
