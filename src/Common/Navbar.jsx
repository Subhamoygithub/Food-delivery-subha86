import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white shadow">
      <h1
        className="text-xl font-bold cursor-pointer"
        onClick={() => navigate("/")}
      >
        Food App 🍔
      </h1>

      <nav className="flex items-center gap-5 font-medium">
        <Link to="/">Home</Link>
        <Link to="/aboutus">About</Link>
         <Link to="/menu">Menu</Link>

        {/* Protected Links */}
        {token && (
          <>
            {/* <Link to="/menu">Menu</Link> */}
            {/* <Link to="/allmenu">All Menu</Link> */}
            <Link to="/booktable"> Table</Link>
          </>
        )}

       
        {!token ? (
          <Link
            to="/login"
            className="px-4 py-1 rounded-lg bg-green-100 text-green-600
            hover:bg-green-200 transition"
          >
            Login
          </Link>
        ) : (
          <div className="flex items-center gap-3">
            <span className="font-semibold text-gray-700">
              Hi, {user?.name} 
            </span>

            <button
              onClick={handleLogout}
              className="px-4 py-1 rounded-lg bg-red-100 text-red-600
              hover:bg-red-200 transition"
            >
              Logout
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
