import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="text-white w-full">
      <nav className="relative h-[70px] flex items-center justify-between px-6 md:px-16 py-4 bg-black/40 backdrop-blur-md shadow-sm">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-tight">
          HCMS
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center text-sm md:text-base font-medium space-x-8">
          <li>
            <Link to="/" className="hover:underline">
              Home
            </Link>
          </li>

          {user?.role === "student" && (
            <li>
              <Link to="/dashboard" className="hover:underline">
                Dashboard
              </Link>
            </li>
          )}

          {user?.role === "admin" && (
            <li>
              <Link to="/admin" className="hover:underline">
                Admin Panel
              </Link>
            </li>
          )}
        </ul>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <>
              <span className="text-xs md:text-sm text-slate-200/80">
                {user.role === "admin" ? "Admin" : "Student"}:{" "}
                <span className="font-semibold">{user.email}</span>
              </span>
              <button
                onClick={handleLogout}
                className="border border-white px-4 py-1.5 rounded-full text-xs md:text-sm hover:bg-white hover:text-black transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="border border-white px-4 py-1.5 rounded-full text-xs md:text-sm hover:bg-white hover:text-black transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="text-xs md:text-sm hover:underline"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          aria-label="menu-btn"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden active:scale-90 transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" fill="white" viewBox="0 0 30 30">
            <path d="M3 7a1 1 0 100 2h24a1 1 0 000-2H3zm0 7a1 1 0 100 2h24a1 1 0 000-2H3zm0 7a1 1 0 100 2h24a1 1 0 000-2H3z" />
          </svg>
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-[70px] left-0 w-full bg-black/90 p-6 md:hidden z-50">
            <ul className="flex flex-col space-y-4 text-base">
              <li>
                <Link to="/" onClick={() => setMenuOpen(false)}>
                  Home
                </Link>
              </li>

              {user?.role === "student" && (
                <li>
                  <Link to="/dashboard" onClick={() => setMenuOpen(false)}>
                    Dashboard
                  </Link>
                </li>
              )}

              {user?.role === "admin" && (
                <li>
                  <Link to="/admin" onClick={() => setMenuOpen(false)}>
                    Admin Panel
                  </Link>
                </li>
              )}

              {!user && (
                <>
                  <li>
                    <Link to="/login" onClick={() => setMenuOpen(false)}>
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link to="/register" onClick={() => setMenuOpen(false)}>
                      Register
                    </Link>
                  </li>
                </>
              )}
            </ul>

            {user && (
              <button
                onClick={() => {
                  setMenuOpen(false);
                  handleLogout();
                }}
                className="mt-6 w-full border border-white py-2 rounded-full text-sm hover:bg-white hover:text-black transition"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
