import { useEffect, useState } from "react"

export default function Users(){

    const [usersList, setUsersList] = useState([]);
    async function fetchUsers() {
        try {
            const apiResponse = await fetch("https://dummyjson.com/users");
            const result = await apiResponse.json();
            console.log(result);
            if (result.users) {
                setUsersList(result.users)
            } else {
                setUsersList([])
            }
        } catch (error) {
            console.log(error);
            
        }
    }

    useEffect(()=>{
        fetchUsers();
    },[])
    console.log('usersList',usersList);
    return (
        <div>
            <h1>All User List</h1>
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