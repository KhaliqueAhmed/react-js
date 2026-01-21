import { useEffect, useState } from "react"
import TodoList from "./components/TodoList"

function App() {
  const [sec,setSec]=useState(0);
  const[isActive, setIsActive]=useState(false);

  useEffect(()=>{
    let interval;

    if(isActive){
      interval=setInterval(()=>{
        setSec((prev)=>prev+1)
      },1000);
    }
     
    
   return ()=> clearInterval(interval);
  },[isActive]);

  const handleStart=()=> setIsActive(true);
    const handleStop=()=> setIsActive(false);
    const handleReset=()=>{
      setIsActive(false);
      setSec(0)
    }
  
  return (<div>
    <h2>Timmer App</h2>
    <h4>{sec} seconds</h4>
    
    <button onClick={handleStart}>Start</button>
    <button onClick={handleStop}>Stop</button>
    <button onClick={handleReset}>Reset</button>
  </div>)
}

export default App