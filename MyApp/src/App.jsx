import { useState } from 'react'
import './index.css'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const addvalue = ()=>{
    setCount(count+1)
  }
  const substractvalue = ()=>{
    setCount(count-1)
  }

  return (
    <>
    <h1>Here is the counter and you can increase or decrease the counter</h1>
    <h2>counter : {count}</h2>
      <button onClick={addvalue}>Increament by 1</button>
      <button onClick={substractvalue}>decrement by 1</button>
    </>
  )
}

export default App
