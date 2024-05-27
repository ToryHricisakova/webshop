import { Link } from "react-router-dom";

const categories: String[] = ["Shirts", "Pants", "Shoes"]

function CategoryList({ gender }: { gender: string }) {
  return (
    <>
      {categories.map((category) => (
        <div key={gender}>
          <Link to={`/products/${gender}/${category}`}>{category}</Link>
        </div>
      ))}
    </>
  );
}

export default CategoryList;
