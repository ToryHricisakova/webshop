import { useSearchParams } from 'react-router-dom';
import SortByCategories from '../components/SortByCategories';

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const gender = searchParams.get('gender');

  console.log(gender)

  return (
    <div>
      <p>{gender}</p>
      <SortByCategories gender={gender}/>
    </div>
  );
}

export default Products;

