import Featured from "../components/Featured.tsx"

function Home() {
  return (
    <>
      <div className="container">
        <h1>Featured</h1>
        <div className="card-deck"><Featured /></div>
      </div>
    </>
  )
}

export default Home;