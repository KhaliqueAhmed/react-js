import { Link } from "react-router-dom";

function UserList() {
    const userData = [
        { id: 1, name: 'khalique' },
        { id: 2, name: 'abid' },
        { id: 3, name: 'ali' },
        { id: 4, name: 'mohsin' },
        { id: 5, name: 'qadir' },
        { id: 6, name: 'danish' },
    ]
    return (<div style={{ marginLeft: 20 }}>
        <h3>Users Lsit</h3>
        {
            userData.map((item) => (<h4>
                <Link to={'/users/' + item.id}>{item.name}</Link>
            </h4>))
        }

        <br /><br />
        <h3>user list with name</h3>
        {
            userData.map((item) => (<h4>
                <Link to={'/users/' + item.id+'/'+item.name}>{item.name}</Link>
            </h4>))
        }
    </div>

    )
}

export default UserList;