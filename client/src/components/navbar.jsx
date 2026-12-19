import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { verifyToken } from "../api/users";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    const check = async () => {
      try {
        await verifyToken();
        setIsAdmin(true);
      } catch {
        setIsAdmin(false);
      }
    };
    check();
  }, [location.pathname]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  return (
    <nav>
      <Link to="/">Main</Link>
      <Link to="/cart">Cart</Link>
      {token ? (
        <>
          {isAdmin && <Link to="/admin">Admin</Link>}
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/user/login">Login</Link>
          <Link to="/user/register">Register</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;
