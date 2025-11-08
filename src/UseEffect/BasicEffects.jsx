import React, { useEffect } from 'react'

function BasicEffects() {
  useEffect(() =>{
    console.log("when its render the first time")
  },[])
  return (
    <div>BasicEffects</div>
  )
}

export default BasicEffects