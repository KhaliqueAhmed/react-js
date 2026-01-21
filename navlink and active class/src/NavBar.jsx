import { NavLink, Outlet } from "react-router-dom";
import './Header.css'

function NavBar() {
  return (
    <div>
      {/* Header part */}
      <div className="header">
        <div>
          <NavLink className="NavLink" to="/">
            <h3>Logo</h3>
          </NavLink>
        </div>

        <div>
          <ul>
            <li>
              <NavLink className="NavLink" to="/">Home</NavLink>
            </li>
            <li>
              <NavLink className="NavLink" to="/about">About</NavLink>
            </li>
            <li>
              <NavLink className="NavLink" to="/contact">Contact</NavLink>
            </li>
            <li>
              <NavLink className="NavLink" to="/college">College</NavLink>
            </li>
            <li>
              <NavLink className="NavLink" to="/users">Users</NavLink>
            </li>
          
            <li>
              <NavLink className="NavLink" to="/users/list">List</NavLink>
            </li>
          </ul>
        </div>
      </div>

      {/* Yahan child components render honge */}
      <Outlet />
    </div>
  );
}

export default NavBar;
