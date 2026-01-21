import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function UserEdit(){
    const [name,setName]=useState('');
    const[age,setAge]=useState('');
    const[city, setCity]=useState('');
    const {id}=useParams();
    const navigate=useNavigate();

    const url='http://localhost:3000/users/'+id;
    
    useEffect(()=>{
         getUserData();
    },[]);

    const getUserData= async()=>{
        
        let response =await fetch(url);
        response =await response.json();
        setName(response.name);
        setAge(response.age);
        setCity(response.city);
    }

    const updateUserData=async()=>{
        let response =await fetch(url,{method:"PUT",
            body:JSON.stringify({name,age,city})
        });
        response= await response.json();
        if(response){
            alert("user data updated");
            navigate("/")
        }

    }
    return(<div>
         <h1>Add new user</h1>
        <input placeholder="Enter User Name"
        onChange={(event)=>setName(event.target.value)}
        value={name}></input>
        <br /><br />

        <input placeholder="Enter User Age"
        onChange={(event)=>setAge(event.target.value)}
        value={age}></input>
        <br /><br />

        <input placeholder="Enter User City"
        onChange={(event)=>setCity(event.target.value)}
        value={city}></input>
        <br /><br />
        <button onClick={updateUserData}>Edit user</button>
    </div>)
}
export default UserEdit;