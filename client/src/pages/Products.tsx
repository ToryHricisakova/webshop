import { useParams } from 'react-router-dom';

function Products() {
  const { gender } = useParams();

  return (
    <div>
      <p>Products in {gender}</p>

    </div>
  );
}

export default Products;
