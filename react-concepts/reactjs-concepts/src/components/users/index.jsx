import { useEffect, useState } from "react"

export default function Users(){

    const [usersList, setUsersList] = useState([]);
    const [pending, setPending] = useState(false);
    async function fetchUsers() {
        try {
            setPending(true);
            const apiResponse = await fetch("https://dummyjson.com/users");
            const result = await apiResponse.json();
            console.log(result);            
            if (result.users) {
                setUsersList(result.users);
                setPending(false);
            } else {
                setUsersList([]);
                setPending(false);
            }
        } catch (error) {
            console.log(error);
            
        }
    }

    function handleFetchListOfUsers(){
        fetchUsers();
    }

    useEffect(()=>{
        // fetchUsers();
    },[])
    console.log('usersList',usersList);
    if(pending) return <h1>Fetching Users, Please wait....</h1>
    return (
        <div>
            <h1>All User List</h1>
            <button onClick={handleFetchListOfUsers}>Fetch Users List</button>
            <ul>
                {
                    usersList && usersList.length > 0 ?
                    usersList.map((userItem)=><li key={userItem.id}>
                        <p>{userItem.firstName} {userItem.lastName}</p>
                    </li>): <h1>No user found, please try again later</h1>
                }
            </ul>
        </div>
    )
}