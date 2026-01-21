import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function UserList() {
  const [usersData, setUsersData] = useState([]);
  const navigate=useNavigate();
  const url = "http://localhost:3000/users";

  useEffect(() => {
    getUsersData();
  }, []);

  async function getUsersData() {

    let response = await fetch(url);
    response = await response.json();

    setUsersData(response); // ✅ fix
  }

  async function userDelete(id) {
    let response = await fetch(url + "/" + id, {
      method: "DELETE"
    });
    response = await response.json();
    if (response) {
      alert("user deleted");
    }
    console.log(response)

    getUsersData()
  }

  async function userEdit(id) {
    navigate('/edit/'+id)
    
  }

  return (
    <div >


      <ul className="space-y-1">
        <li className="p-3 bg-white rounded-lg shadow-md w-64 flex justify-between">
          <span >Name</span>
          <span>Age</span>
          <span>City</span>
          <span>Action</span>
        </li>
        {usersData.map((user) => (
          <li
            key={user.id}
            className="p-3 bg-white rounded-lg shadow-md w-64 flex justify-between"
          >
            <span>{user.name}</span>
            <span>{user.age}</span>
            <span>{user.city}</span>
            <span>
              <button onClick={() => userDelete(user.id)}>Delete</button>
              <button onClick={() => userEdit(user.id)}>Edit</button>

            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
