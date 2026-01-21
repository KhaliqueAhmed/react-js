import { useId } from "react";

function App() {
  const user=useId();
  const user2=useId();
  return (
    <>
    <div>
      <form action="">
        <label htmlFor={user+"name"}>Name: </label>
        <input type="text" id={user+"name"} placeholder="Enter user name" />
        <br />

        <label htmlFor={user+"pass"}>Password: </label>
        <input type="password" name="" id={user+"pass"} />
        <br />

        <label htmlFor={user+"skills"}>Skills: </label>
        <input type="text" id={user+"skills"}/>

      </form>
      <hr />
    
      <form action="">
        <label htmlFor={user2+"name"}>Name: </label>
        <input type="text" id={user2+"name"} placeholder="Enter user name" />
        <br />

        <label htmlFor={user2+"pass"}>Password: </label>
        <input type="password" name="" id={user2+"pass"} />
        <br />

        <label htmlFor={user2+"name"}>Skills: </label>
        <input type="text" id={user2+"skills"}/>

      </form>
    </div>
    </>
  );
}

export default App;