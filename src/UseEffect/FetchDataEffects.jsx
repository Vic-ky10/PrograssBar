import React, { useEffect, useState } from 'react'

function FetchDataEffects() {
 const [datas, setDatas] = useState([])
    useEffect(() =>{
        fetch ('https ://jsonplacehoolder.typicode.com/posts')
        .then(res => res.json())
        .then(data => setDatas(data))
        .catch((err) => console.log(err))
    },[])
  return (
    <div>
        {datas.length > 0 ? (
     
                <li>{datas[0].title}</li>
          
        ) :( <h2> loading</h2>)}
    </div>
  )
}

export default FetchDataEffects