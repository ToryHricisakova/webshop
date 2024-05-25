import { useParams } from 'react-router-dom';

function Product() {
  const { product } = useParams();

  return <p>Product { product }</p>
}

export default Product;