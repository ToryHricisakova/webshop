import { useParams } from 'react-router-dom';


function Products() {
  const { gender, category } = useParams();

  return (
    <div>
      <p>Products in {gender} and {category}</p>

    </div>
  );
}

export default Products;

