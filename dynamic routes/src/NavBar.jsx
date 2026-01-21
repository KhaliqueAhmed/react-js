import { Link, Outlet } from "react-router-dom";
import './Header.css'

function NavBar() {
  return (
    <div>
      {/* Header part */}
      <div className="header">
        <div>
          <Link className="link" to="/">
            <h3>Logo</h3>
          </Link>
        </div>

        <div>
          <ul>
            <li>
              <Link className="link" to="/">Home</Link>
            </li>
            <li>
              <Link className="link" to="/about">About</Link>
            </li>
            <li>
              <Link className="link" to="/contact">Contact</Link>
            </li>
            <li>
              <Link className="link" to="/college">College</Link>
            </li>
            <li>
              <Link className="link" to="/users">Users</Link>
            </li>
          
            <li>
              <Link className="link" to="/users/list">List</Link>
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
