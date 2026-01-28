import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";

const Dashboard=()=>{
    return(
        <div style={{ display: "flex", height: "100vh" }}>
            <Sidebar/>
            <div style={{ flex: 1 }}>
                <Navbar/>
                <div style={{ padding: "20px" }}>
                    <Outlet/>
                </div>
            </div>
        </div>
    )
}

export default Dashboard;