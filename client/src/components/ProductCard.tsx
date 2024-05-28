import AddToCartButton from "./AddToCartButton";
import { Product } from "../types/Product";
import { Link } from "react-router-dom";

function ProductCard({ product }: { product: Product }) {
  return (
      <div className="card">
        <div className="card-tag">Featured</div>
        <Link to={`/product/${product.id}`}>
          <img src={product.imagePath} className="card-img-top" />
        </Link>
        <div className="card-body">
          <Link to={`/products/${product.id}`}>
            <h5 className="card-title" style={{textDecoration: 'none'}}>{product.name}</h5>
            <p className="price-text" >{product.price} DKK</p>
          </Link>
        </div>
        <AddToCartButton productId={product.id} />
      </div>
  );
};

export default ProductCard;
