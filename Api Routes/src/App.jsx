import { NavLink, Route,Routes } from "react-router-dom";
import UserList from "./UserList";
import UserAdd from "./UserAdd";
import UserEdit from './UserEdit';

function App() {

  return (
    <div >
    <div>
      <ul>
        <li>
          <NavLink to='/' >List</NavLink>
          <NavLink to='add'>Add Users</NavLink>
      
        </li>
      </ul>
    </div>
      
    <Routes>
    <Route path="/" element={<UserList/>}/>
    <Route path="/add" element={<UserAdd/>}/>
    <Route path="/edit/:id" element={<UserEdit/>}/>
    </Routes>
    </div>
  );
}

export default App;
