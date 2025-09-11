import { useEffect, useState } from "react"
import DessertCard from "./components/DessertCard"
import { getDesserts } from "./services/DessertServices"
import Parent from "./components/Parent"

export type Dessert = {
  image: {
    thumbnail: string,
    mobile: string,
    tablet: string,
    desktop: string
  },
  name: string,
  category: string,
  price: number
}

const App = () => {
  const [desserts, setDesserts] = useState<Dessert[]>([])

  useEffect(()=>{
    getDesserts().then(data => {
      setDesserts(data)
    })
  }, [])

  return (
    <main>
      <section className="dessertsWrapper">
        { desserts.map(dessert => <DessertCard {...dessert} />) }
      </section>
      <section>
        <h1>Your Cart (0)</h1>
        <Parent/>
      </section>
    </main>
  )
}

export default App