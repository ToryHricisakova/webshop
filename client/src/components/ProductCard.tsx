function ProductCard(){
  return (
    <div className="col mb-4" style={{ maxWidth: '400px' }}>
      <a 
        className="card-link" 
   
        href="product.html"
      >
        <div className="card">
          <div className="card-tag">Featured</div>
          <img src="./src/assets/itu-logo.svg" className="card-img-top" />
          <div className="card-body">
            <h5 className="card-title">{}</h5>
            <p className="price-text">{} dkk</p>
            <button className="btn btn-sm btn-primary add-to-cart-button">
              Add to Cart
            </button>
          </div>
        </div>
      </a>
    </div>
  );
};

export default ProductCard;
