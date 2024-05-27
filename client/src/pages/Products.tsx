import { useParams } from 'react-router-dom';
import ProductPage from '../components/ProductPage';

function Products() {
  const { gender, category } = useParams();

  return (
    <div>
      <p>Products in {gender} and {category}</p>
      <><ProductPage /></>
    </div>
  );
}

export default Products;

