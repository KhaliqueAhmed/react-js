import { useState } from "react";

function App() {
  const colors=JSON.parse(localStorage.getItem('color'))
  const [r,setR]=useState(colors && colors.r?colors.r:0);
  const[g,setG]=useState(colors && colors.g?colors.g:0);
  const[b,setB]=useState(colors && colors.b?colors.b:0);

   const save=()=>{

    localStorage.setItem("color",JSON.stringify({r,g,b}))
    }
  
  return (
   
    <div style={{marginLeft:30}}>
          <h1>Color Mixer</h1>
          <div style={{backgroundColor:'rgb('+r+', '+g+', '+b+')', width:200, height:200,}}></div>
          <label htmlFor="" style={{marginRight:16}} >Red</label>
          <input type="range" min={0} max={255} 
          onChange={(event)=>setR(event.target.value)}
          value={r}/> <br />
      
          <label htmlFor="" style={{marginRight:2}}>Green</label>
          <input type="range" min={0} max={255}
           onChange={(event)=>setG(event.target.value)}
           value={g}/> <br />
          

          <label htmlFor="" style={{marginRight:15}}>Blue</label>
          <input type="range" min={0} max={255} 
          onChange={(event)=>setB(event.target.value)}
          value={b} />
          <br />

          <button onClick={save} 
          style={{backgroundColor:'blue', color:'white', borderRadius:50,  padding:5,fontWeight:'bold'}}>Save color combination</button>
          </div>
  );
}

export default App;

