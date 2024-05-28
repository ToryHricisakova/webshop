import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Category } from '../types/Category'

function SortByCategories({ gender }: { gender: string | null }) {

  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`http://localhost:3000/categories/${gender}`, {
      method: 'GET',
      headers: {'Content-Type': 'application/json;charset=utf-8'}
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        console.log(data)
        setCategories(data)
      })
      .catch(error => {
        setError(error.message);
      });
  }, [gender]);

  if (error) { return <div>Error: {error}</div>; }

  return (
    <>
      <Link to={`/products?gender=${gender}`}>Any</Link>
      { categories.map(category => (
        <Link key={category.id} to={`/products?gender=${category.gender}&cat=${category.id}`}>{ category.name }</Link>
      ))}
    </>
  )
}

export default SortByCategories;
