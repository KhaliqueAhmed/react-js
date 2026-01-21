import { useEffect, useState } from "react";

function App() {
  const [usersData, setUsersData] = useState([]);

  useEffect(() => {
    getUsersData();
  }, []);

  async function getUsersData() {
    const url = "http://localhost:3000/users";
    let response = await fetch(url);
    response = await response.json();

    setUsersData(response); // ✅ fix
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      
      <h1 className="bg-gray-100 p-6 text-blue">Make Routes and Pages for Add user and User list UI</h1>
      <ul className="space-y-2">
        <li className="p-3 bg-white rounded-lg shadow-md w-64 flex justify-between">
          <span >Name</span>
          <span>Age</span>
          <span>City</span>
        </li>
        {usersData.map((user) => (
          <li
            key={user.id}
            className="p-3 bg-white rounded-lg shadow-md w-64 flex justify-between"
          >
            <span>{user.name}</span>
            <span>{user.age}</span>
            <span>{user.city}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
