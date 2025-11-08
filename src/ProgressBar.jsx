import React, { useState, useEffect } from "react";

function ProgressBar() {
  const [progress, setProgress] = useState(0);
useEffect(()=> {
  if(progress < 100) {
        const timer = setInterval(() => {
          setProgress((count ) => count + 1)
         
        },50)  
        return ()=> clearInterval(timer)
  }
},[progress])
  return (
    <body style={{ position :"absolute" , top:"30%" , left:"40%", backgroundColor:"yellow"}}>  

     <h2 style={{textAlign:'center'}}>Prograss bar</h2>
     <br /><br />
    <div style={{width:"300px", height:"45px" , border:"1px solid black",borderRadius:"10px ", overflow:"hidden", }}>
      <div
        style={{ height:"100%" 
          , width:`${progress}%`
           , backgroundColor:"red"
            , textAlign:"center",
            padding :" 10px"
             
                         
        }}
      >
        {progress}%
      </div>
    </div>
      </body>
  );
}

export default ProgressBar;
