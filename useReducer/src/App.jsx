import { useReducer } from "react";

const emptyData={
  name:'', email:'', password:'', city:'', address:''
}

const reducer=(data,action)=>{
  return {...data,[action.type]: action.val}
}
function App() {
  const [state,dispatch]=useReducer(reducer, emptyData);

  
  
  return (<div>
    <h1>useReducer</h1>
    <input type="text" onChange={(event)=>dispatch({val:event.target.value, type:'name'})} placeholder="Enter name" />
    <br /> <br />
    <input type="email" onChange={(event)=>dispatch({val:event.target.value, type:'email'})} placeholder="Enter email" />
    <br /><br />
    <input type="password" onChange={(event)=>dispatch({val:event.target.value, type:'password'})} placeholder="Enter password" />
    <br /><br />
    <input type="text" onChange={(event)=>dispatch({val:event.target.value, type:'city'})} placeholder="Enter city" />
    <br /><br />
    <input type="text" onChange={(event)=>dispatch({val:event.target.value, type:'address'})} placeholder="Enter address" />
    <br /><br />
    <button >Add Details</button>
    <br /><br />
    <ul>
      <li>Name: {state.name}</li>
      <li>Email: {state.email}</li>
      <li>Password: {state.password}</li>
      <li>Addresss: {state.address}</li>
      <li>City:{state.city}</li>
    </ul>

  </div>)
}

export default App;
