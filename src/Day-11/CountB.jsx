import React from 'react'

function CountB({setCount}) {
  return (
    <div>
        <button onClick={() => setCount((c)=> c+1)}>increament</button>
    </div>
  )
}

export default CountB