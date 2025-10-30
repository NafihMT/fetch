import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [data, setData] = useState([])

  useEffect(()=>{
    fetch("https://dummyjson.com/quotes?limit=10")
    .then(res=>res.json())
    .then(data=>setData(data.quotes))
    .catch(err=>console.log(err.message))
  },[])

  return (
    <>
        <ul>
          {data.map((d)=>(
            <li key={d.id}>
              {d.quote}
            </li>
          ))}
        </ul>
    </>
  )
}

export default App
