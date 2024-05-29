import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Category } from '../types/Category'

function SortByCategories({ gender, categoryId }: { gender: string | null, categoryId: number | null }) {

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
      <div className="filter">
        <Link className={`filter-button ${categoryId === null ? 'chosen' : ''}`} to={`/products?gender=${gender}`}>All</Link>
      { categories.map(category => (
        <Link className={`filter-button ${category.id === categoryId ? 'chosen' : ''}`} key={category.id} to={`/products?gender=${ category.gender }&cat=${ category.id }`}>{ category.name }</Link>
      ))}
      </div>
    </>
  )
}

export default SortByCategories;
