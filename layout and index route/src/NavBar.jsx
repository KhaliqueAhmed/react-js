import {Link} from "react-router-dom";
import './Header.css'
function NavBar(){
    return(
        <div className="header">
            <div>
                <Link  className="link" to="/">
                <h3>Logo</h3></Link>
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
                </ul>
            </div>
        </div> 
    )
}

export default NavBar;