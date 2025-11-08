import React, { useEffect, useState } from 'react'

function Practise() {

    const [count,setCount] = useState(0)
    const  [value , setValue] = useState(0)

    useEffect(() => {
      console.log("call useEffects")
     document.title = `increament ${value}`
    },[value  ])
  return (
    <div>
     <h1>number :{count } value : {value}</h1>
     <button onClick={() => setCount(count +1)}> set </button>
      <button onClick={() => setValue(value +1 )}> val </button>
    </div>
  )
}

export default Practise