import { Suspense, use } from "react";

const fetchData=()=>fetch('http://localhost:3000/users').then((response)=>response.json());
const userResource =fetchData();
function App() {
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
          <h1>use Api</h1>
          <Suspense fallback={<p>Loading....</p>}>
          <Users userResource={userResource}/>
          </Suspense>
          </div>
  );
}

export default App;
const Users=({userResource})=>{
  const userData=use(userResource);
  return(<div>
    <h2>Users list</h2>
    {
      userData.map((user)=>(
        <h1>Name: {user.name}</h1>
      )

      )
    }
  </div>)
  
}