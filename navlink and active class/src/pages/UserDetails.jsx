import { Link, useParams } from "react-router-dom"

function UserDetails(){
    const paramsData=useParams();
    return(<div style={{marginLeft:20}}>
        <h3>User details page</h3>
        <h4>User id is : {paramsData.id}</h4>
        <Link to={'/users/'}>Back</Link>
    </div>)
}

export default UserDetails