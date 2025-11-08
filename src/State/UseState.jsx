import { useEffect, useState } from "react";

function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Effect started!"); // 🟢 runs when component mounts

    const interval = setInterval(() => {
      setCount((c) => c + 1 )
    
    }, 1000);
      if(count > 10){    
        setCount((c) => c+3)
      }
    ;

    // 🧹 Cleanup function
    return () => {
      clearInterval(interval);
      console.log("Timer stopped!"); // 🔴 runs when component unmounts
    };
  }, [count]);

  return <h2>Timer: {count}</h2>;
}

export default Timer;