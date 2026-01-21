import { NavLink, Outlet } from "react-router-dom";

function College(){
    //nested route me relative path dena hota hai.
    return(
        <div className="college" style={{textAlign:'center'}}>
            <h3>College Page</h3>
            <NavLink className='link' to='student'>Student</NavLink>
            <NavLink className='link' to='departments'>Departments</NavLink>
            <NavLink className='link' to='details'>College Details </NavLink>
            <Outlet/>
        </div>
    )
}
export default College;