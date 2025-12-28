import { Outlet } from "react-router-dom";
import Header from "../headers";

function Layout(){
    return (
        <div>
            <Header/>
            <Outlet/>
        </div>
    )
}

export default Layout