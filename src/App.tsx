import { useEffect, useState } from "react"
import DessertCard from "./components/DessertCard"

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
    fetch("/data.json")
    .then(res => res.json())
    .then(data => {
      setDesserts(data)
    })
  }, [])

  return (
    <div>
      { desserts.map(dessert => <DessertCard {...dessert} />) }
    </div>
  )
}

export default App