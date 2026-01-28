import { useState } from "react";
import Pagination from "../components/common/Pagination";

const aboutSections = [
  {
    title: "Why this project is unique",
    points: [
              "This is not a simple dashboard UI.",
              "It demonstrates real-world admin panel architecture.",
              "Applied major React concepts such as hooks, state management, routing, pagination, API integration and many more in a single project."
            ],
  },
  {
    title: "Context API",
    points: [
      "Used for authentication state management",
      "Avoids prop drilling",
      "Implemented via AuthContext and custom hook useAuth()",
    ],
  },
  {
    title: "Protected Routes",
    points: [
      "Routes are protected using a wrapper component.",
      "Unauthorized users are redirected using Navigate.",
    ],
  },
  {
    title: "React Router (Nested Routing)",
    points: [
      "Dashboard uses nested routes.",
      "Sidebar and Navbar remain persistent.",
      "Dynamic content is rendered using Outlet.",
    ],
  },
  {
    title: "State Management",
    points: [
      "useState for UI and form state.",
      "Derived state for search, sort, pagination.",
    ],
  },
  {
    title: "Side Effects",
    points: [
      "useEffect used for API calls",
      "Pagination reset on filter change",
    ],
  },
  {
    title: "Performance Optimization",
    points: [
      "useMemo used to optimize search and sorting",
      "Prevents unnecessary recalculations on re-render",
    ],
  },
  {
    title: "Pagination Logic",
    points: [
      "Client-side pagination using slice()",
      "Page reset handled on filter changes",
    ],
  },
  {
    title: "Reusable Components",
    points: [
      "SearchInput",
      "SortSelect",
      "Pagination",
      "Layout components (Navbar, Sidebar)",
    ],
  },
  {
    title: "Authentication Flow",
    points: [
      "Login → save user in localStorage",
      "Context initializes state from localStorage",
      "Logout clears state and storage",
    ],
  },
  {
    title: "UX Considerations",
    points: [
      "Loading state",
      "Error handling",
      "Empty state",
      "Clean admin UI layout",
    ],
  },
  {
    title: "What I Learned",
    points: [
      "Real-world React architecture",
      "Separation of concerns",
      "Performance vs premature optimization",
      "How admin panels are structured",
    ],
  },
];

const About = () => {
    const [currentpage, setCurrentPage] = useState(1);
      const usersPerPage = 2;
      const totalPages = Math.ceil(aboutSections.length / usersPerPage);
        const startindex = (currentpage - 1) * usersPerPage;
        const endindex = startindex + usersPerPage;
      
        const paginatedUsers = aboutSections.slice(startindex, endindex);
      
  return (
    <div>
    <h2>Admin Dashboard : Project Overview</h2>
      
        {paginatedUsers.map((user,index) => (
            <div key={index}>
              <h4>{user.title}</h4>
              <ul>
                {user.points.map((point,i)=>(
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          
        ))}
      

      <Pagination
        currentPage={currentpage}
        totalPages={totalPages}
        onPrev={() => setCurrentPage((p) => p - 1)}
        onNext={() => setCurrentPage((p) => p + 1)}
      />
    </div>
  );
};

export default About;
