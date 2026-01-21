import { NavLink, Outlet, Link } from "react-router-dom";

function College() {
  // nested route me relative path dena hota hai.
  return (
    <div className="college" style={{ textAlign: "center" }}>
      <h3>College Page</h3>

      {/* Back to home */}
      <Link className="link" to="/">
        <h4>Go to Back Home</h4>
      </Link>

      {/* Nested route navigation */}
      <NavLink className="link" to="">
        Student
      </NavLink>
      <NavLink className="link" to="departments">
        Departments
      </NavLink>
      <NavLink className="link" to="details">
        College Details
      </NavLink>

      {/* Nested routes render here */}
      <Outlet />
    </div>
  );
}

export default College;
