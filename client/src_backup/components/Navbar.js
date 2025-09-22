import { Link } from "react-router-dom";

export default function Navbar({ token, setToken, user }) {
  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken("");
  };

  return (
    <nav>
      <Link to="/">Home</Link> | <Link to="/courses">Courses</Link> | 
      {!token ? (
        <>
          <Link to="/login">Login</Link> | <Link to="/register">Register</Link>
        </>
      ) : (
        <>
          <span>Welcome, {user?.name}</span> | <button onClick={handleLogout}>Logout</button>
        </>
      )}
    </nav>
  );
}
