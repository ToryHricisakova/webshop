import { useSearchParams } from 'react-router-dom';
import SortByCategories from '../components/SortByCategories';
import ProductsFilter from '../components/Products'


function Products() {
  const [searchParams] = useSearchParams();
  const gender = searchParams.get('gender');
  const categoryIdParam: string | null = searchParams.get('cat');
  const categoryId: number | null = categoryIdParam !== null ? Number(categoryIdParam) : null;


  return (
    <div className="container">
      <h1>{gender}</h1>
      <SortByCategories gender={gender} categoryId={categoryId}/>
      <div className="card-deck"><ProductsFilter gender={gender} categoryId={categoryId} /></div>
    </div>
  );
}

export default Products;

