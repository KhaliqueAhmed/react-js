import { useState } from "react";

function UserAdd(){
    const [name, setName]=useState('');
    const [age, setAge]=useState('');
    const [city, setCity]=useState('');

    const createUser=async()=>{
       
        const url='http://localhost:3000/users';
        let response=await fetch(url, {method:"Post",
            body:JSON.stringify({name,age,city})
            

        });
        response =await response.json();
        console.log(response)
        if(response){
            alert('New user Added')
        }
    }
    return(<div className="margin-5">
        <h1>Add new user</h1>
        <input placeholder="Enter User Name"
        onChange={(event)=>setName(event.target.value)}></input>
        <br /><br />
        <input placeholder="Enter User Age"
        onChange={(event)=>setAge(event.target.value)}></input>
        <br /><br />
        <input placeholder="Enter User City"
        onChange={(event)=>setCity(event.target.value)}></input>
        <br /><br />
        <button onClick={createUser}>Add User</button>
    </div>)
}

export default UserAdd;