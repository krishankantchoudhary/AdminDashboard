import { useAuth } from "../context/AuthContext";
import { HiHand } from "react-icons/hi";
import { Link } from "react-router-dom";

const Home = () => {
  const { user } = useAuth();

  return (
    <div style={{ alignItems: "center", gap: "8px" }}>
      <h2>
        Welcome, {user?.name}{" "}
        <HiHand style={{ color: "#f59e0b", marginRight: "8px"}} />
      </h2>
      
        <span style={{display:"flex",gap:"2px", fontSize:"18px"}}>
            Explore
        <Link to="/dashboard/users" style={{color:"blue", textDecoration:"none"}}>Users</Link>,
        <Link to="/dashboard/about" style={{color:"blue", textDecoration:"none",}}>Project Info</Link>
        , 
        and Admin Features
        </span>
        
    </div>
  );
};

export default Home;
