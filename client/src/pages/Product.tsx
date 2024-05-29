import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Product } from '../types/Product';
import AddToCartButton from '../components/AddToCartButton'

const ProductPage: React.FC = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);

  console.log(productId)

  useEffect(() => {
    fetch(`http://localhost:3000/products/${productId}`)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(
        data => setProduct(data))
      .catch(
        error => setError(error.message));
  }, [productId]);

  if (error) {
    return <div>Error: {error}</div>;
  }
  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container product" key={product.id}>
      <img className="product-image" src={`.${product.imagePath}`} alt={product.name} />
      <div className="product-box">
        <div className="product-details">
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <p>{product.price} DKK</p>
        </div>
        <AddToCartButton productId={product.id}/>
      </div>
    </div>
  );
};

export default ProductPage;