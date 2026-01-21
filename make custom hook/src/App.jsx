
import useToggle from "./useToggle";

function App() {
  const[value, toggleValue]=useToggle(true)
  
  return (
    <>
    <button onClick={toggleValue}>Toggle heading</button>
    <button onClick={()=>toggleValue(false)}>Hide heading</button>
    <button onClick={()=>toggleValue(true)}>Show heading</button>

    {
      value? <h3>Custom hooks in react js</h3> :null
    }
     </>

  );
}

export default App;