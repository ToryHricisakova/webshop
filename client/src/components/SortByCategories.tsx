function SortByCategories() {


  return (
    <>
      <div className="dropdown">
        <p>Filter</p>
        <div className="dropdown-content">
          <a href='products.html?gender=Male'>All</a>

        </div>
        <script>createDropdownContent()</script>
      </div>
    </>
  )
}

export default SortByCategories;