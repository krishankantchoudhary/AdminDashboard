import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div style={styles.sidebar}>
      <h3 style={styles.title}>Admin Panel</h3>

      <ul style={styles.menu}>
        <li style={styles.item}>
          <Link to="/dashboard/home" style={styles.link}>
            Home
          </Link>
        </li>
        <li style={styles.item}>
          <Link to="/dashboard/users" style={styles.link}>
            Users
          </Link>

        </li>

        <li style={styles.item}>
          <Link to="/dashboard/products" style={styles.link}>
            Products
          </Link>
        </li>

        <li style={styles.item}>
          <Link to="/dashboard/orders" style={styles.link}>
            Orders
          </Link>
        </li>

         <li style={styles.item}>
          <Link to="/dashboard/about" style={styles.link}>
            Project Info
          </Link>
        </li>

      </ul>
    </div>
  );
};

export default Sidebar;

// 🔹 styles object
const styles = {
  sidebar: {
    width: "220px",
    height: "100vh",
    backgroundColor: "#dedfe3",
    color: "#363131",
    padding: "20px",
    boxSizing: "border-box"
  },
  title: {
    marginBottom: "24px",
    fontSize: "18px",
    borderBottom: "1px solid #374151",
    paddingBottom: "10px",
    textAlign: "left"

  },
  menu: {
    listStyle: "none",
    padding: 0,
    margin: 0
  },
  item: {
    marginBottom: "2px"
  },
  link: {
    display: "block",
    padding: "10px 12px",
    borderRadius: "6px",
    color: "#0e0e10",
    textDecoration: "none",
    fontSize: "30x"
  }
};
