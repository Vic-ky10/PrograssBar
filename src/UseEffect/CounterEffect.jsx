import React, { useState } from 'react'

function CounterEffect() {
  const [count,setCount] = useState(0)
  useState(() => {
    console.log("call useEffects")
     document.title = `count: ${count}`
  },[count])
  return (
    <div>
      <h1>count: {count}</h1>
      <button onClick={()=> setCount(count + 1 )}>increase</button>
    </div>
  )
}

export default CounterEffect