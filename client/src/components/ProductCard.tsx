import AddToCartButton from "./AddToCartButton";
import { Product } from "../types/Product";
import { Link } from "react-router-dom";

function ProductCard({ product }: { product: Product }) {
  return (
    <div style={{ maxWidth: '400px' }}>
      <div className="card">
        <div className="card-tag">Featured</div>
        <Link to={`/products/${product.id}`}>
          <img src="./src/assets/itu-logo.svg" className="card-img-top" />
        </Link>
        <div className="card-body">
          <Link to={`/products/${product.id}`}>
            <h5 className="card-title">{product.name}</h5>
          </Link>
          <p className="price-text">{product.price} dkk</p>
          <AddToCartButton productId={product.id} />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
