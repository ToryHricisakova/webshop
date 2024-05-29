import AddToCartButton from "./AddToCartButton";
import { Product } from "../types/Product";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductCard({ product }: { product: Product }) {
  const [error, setError] = useState<string | null>(null);
  const [featured, setFeatured] = useState<boolean>(false);

  useEffect(() => {
    fetch(`http://localhost:3000/products/${product.id}/categories`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json;charset=utf-8' }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        const isFeatured = data.some((category: { id: number; }) => category.id === 0);
        setFeatured(isFeatured);
        console.log(product.name, isFeatured);
      })
      .catch(error => {
        setError(error.message);
      });
  }, [product]);

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="card">
      <div className={`card-tag ${featured ? '' : 'hidden'}`}>Featured</div>
      <Link to={`/product/${product.id}`}>
        <img src={product.imagePath} className="card-img-top" alt={product.name} />
      </Link>
      <div className="card-body">
        <Link to={`/products/${product.id}`}>
          <h5 className="card-title" style={{ textDecoration: 'none' }}>{product.name}</h5>
          <p className="price-text">{product.price} DKK</p>
        </Link>
      </div>
      <AddToCartButton productId={product.id} />
    </div>
  );
}

export default ProductCard;
