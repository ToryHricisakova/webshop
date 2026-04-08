import Featured from "../components/Featured.tsx"
import WelcomeMessage from '../components/WelcomeMessage.tsx';


export default function Home() {
  return (
    <>
      <div className="container">
        <WelcomeMessage />
        <h1>Featured</h1>
        <div className="card-deck"><Featured /></div>
      </div>
    </>
  )
}