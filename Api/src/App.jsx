import { useEffect, useState } from "react";

function App() {
  const [usersData, setUsersData] = useState([]);

  useEffect(() => {
    getUsersData();
  }, []);

  async function getUsersData() {
    const url = "https://dummyjson.com/users";
    let response = await fetch(url);
    response = await response.json();

    setUsersData(response.users); // ✅ fix
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        Tailwind CSS Working! 🎉
      </h1>

      <ul className="space-y-2">
        <li className="p-3 bg-white rounded-lg shadow-md w-64 flex justify-between">
          <span >First Name</span>
          <span>Last Name</span>
        </li>
        {usersData.map((user) => (
          <li
            key={user.id}
            className="p-3 bg-white rounded-lg shadow-md w-64 flex justify-between"
          >
            <span>{user.firstName}</span>
            <span>{user.lastName}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
