import { useState, useEffect } from "react";
import { useMemo } from "react";
import SearchInput from "../components/common/SearchInput";
import SortSelect from "../components/common/SortSelect";
import Pagination from "../components/common/Pagination";
import { MdDelete } from "react-icons/md";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [searchtext, setSearchText] = useState("");
  const [sortorder, setSortOrder] = useState("asc");

  const [currentpage, setCurrentPage] = useState(1);
  const usersPerPage = 3;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setError(null);
        setLoading(true);

        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) {
          throw new Error("failed to fetch users");
        }
        const data = await res.json();
        setUsers(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  //Search(filter)
  // const filterUsers=users.filter((user)=>(
  //     user.name.toLowerCase().includes(searchtext.toLowerCase()) ||
  //     user.email.toLowerCase().includes(searchtext.toLowerCase())
  // ))
  // console.log(filterUsers)
  // //sort
  // const sortedUsers=[...filterUsers].sort((a,b)=>{
  //     if(sortorder==="asc"){
  //         return a.name.localeCompare(b.name);
  //     }
  //     else{
  //         return b.name.localeCompare(a.name);
  //     }
  // })
  // console.log(sortedUsers)

  const optimizedUsers = useMemo(() => {
    //search (filter)
    const filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(searchtext.toLowerCase()) ||
        user.email.toLowerCase().includes(searchtext.toLowerCase()),
    );
    console.log(filtered); //check optimization

    //sort (copy + sort to avoid mutation)
    return [...filtered].sort((a, b) => {
      if (sortorder === "asc") {
        return a.name.localeCompare(b.name);
      } else {
        return b.name.localeCompare(a.name);
      }
    });
  }, [users, searchtext, sortorder]);

  //Pagination calculation
  const totalPages = Math.ceil(optimizedUsers.length / usersPerPage);
  const startindex = (currentpage - 1) * usersPerPage;
  const endindex = startindex + usersPerPage;

  const paginatedUsers = optimizedUsers.slice(startindex, endindex);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchtext, sortorder]);

  const handleDelete = (id) => {
    const filtdata = users.filter((prev) => prev.id !== id);
    setUsers(filtdata);
  };

  //conditional rendering
  if (loading) return <p>Loading Users...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Users Page</h2>
      {/* Search input
            <input
            style={{ marginRight: "10px" }}
            type="text"
            value={searchtext}
            placeholder="search by name or email"
            onChange={(e)=>setSearchText(e.target.value)}
            /> */}
      <div style={styles.controls}>
        <SearchInput
         style={styles.input}
          value={searchtext}
          placeholder="search by name or email"
          onChange={setSearchText}
        />

        {/* sort input
            <select
            value={sortorder}
            onChange={(e)=>setSortOrder(e.target.value)}
            >
                <option value="">Select :</option>
                <option value="asc">Name A-Z</option>
                <option value="desc">Name Z-A</option>
            </select> */}
        <SortSelect value={sortorder} onChange={setSortOrder} />
      </div>

      {/* Empty State */}
      {paginatedUsers.length === 0 && !loading && (
        <p style={styles.empty}>No users found</p>
      )}

      <ul style={styles.list}>
        {paginatedUsers.map((user) => (
          <li key={user.id} style={styles.card}>
            <div style={styles.row}>
              {/* Left content */}
              <div>
                <h4 style={styles.name}>{user.name}</h4>
                <p style={styles.email}>{user.email}</p>
              </div>

              {/* Right delete button */}
              <button
                style={styles.deleteBtn}
                onClick={() => handleDelete(user.id)}
              >
                <MdDelete size={20} color="red" />
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Pagination Control
            
            <div style={{ marginTop: "20px" }}>
                <button
                disabled={currentpage===1}
                onClick={()=>setCurrentPage((p)=>p-1)}
                >Prev</button>
            
            <span style={{ margin: "0 10px" }}>
                Page {currentpage} of {totalPage} 
            </span>
            
                <button
                disabled={currentpage===totalPage}
                onClick={()=>setCurrentPage((p)=>p+1)}
                >Next</button>
            </div> */}

      <Pagination
        currentPage={currentpage}
        totalPages={totalPages}
        onPrev={() => setCurrentPage((p) => p - 1)}
        onNext={() => setCurrentPage((p) => p + 1)}
      />
    </div>
  );
};

const styles = {

  container: {
    maxWidth: "800px",
    margin: "40px auto",
    padding: "24px",
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    //boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
  controls: {
    display: "flex",
    gap: "15px",
    marginBottom: "20px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  card: {
    padding: "16px",
    marginBottom: "12px",
    borderRadius: "8px",
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
    transition: "all 0.2s ease",
    cursor: "pointer",
  },
  name: {
    margin: 0,
    fontSize: "16px",
    color: "#111827",
  },
  email: {
    margin: "4px 0 0",
    fontSize: "14px",
    color: "#6b7280",
  },
  empty: {
    textAlign: "center",
    color: "#6b7280",
    marginTop: "20px",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  deleteBtn: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
  },
  input:{
    padding:"40px",
    borderRadius:"10px"
  }
};

export default Users;
