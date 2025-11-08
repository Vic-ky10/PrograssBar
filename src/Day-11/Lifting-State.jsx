import React, { useState } from 'react'
import CountB from './CountB'
import CountA from './CountA'

function Lifting() {
  const [count,setCount] = useState (0)
   
    return (
    <div>
        
        
        <CountA  count ={count} />
        <CountB  setCount ={setCount } />
    </div>
  )
}

export default Lifting