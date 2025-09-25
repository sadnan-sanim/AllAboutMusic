import React from "react";
import { Link, NavLink } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { ReactComponent as LogoIcon } from "../images/musicalLogo.svg"; // Adjust the path

const Navbar = () => {
  const { user } = useAuth();

  return (
    <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 h-16 sticky top-0 shadow-2xl z-50 border-b border-blue-800 ">
      <div className="container mx-auto flex justify-between items-center p-4">
        <Link to="/" className="flex items-center group">
          <div className="w-10 h-10 rounded-full  mr-3 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
            <LogoIcon className="w-full h-full" />
          </div>
          <span className="font-bold text-2xl bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
            AllAboutMusic
          </span>
        </Link>
        <div className="space-x-2">
          <NavLink
            to="/services"
            className={({ isActive }) =>
              isActive
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-5 py-2 rounded-lg font-medium shadow-lg transform scale-105"
                : "text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-cyan-600 hover:to-blue-700 hover:shadow-lg px-5 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
            }
          >
            Services
          </NavLink>
          <NavLink
            to="/staffs"
            className={({ isActive }) =>
              isActive
                ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-5 py-2 rounded-lg font-medium shadow-lg transform scale-105"
                : "text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-cyan-600 hover:to-blue-700 hover:shadow-lg px-5 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
            }
          >
            Staffs
          </NavLink>
          {user.email ? (
            <>
              {user.role === "user" && (
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) =>
                    isActive
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-5 py-2 rounded-lg font-medium shadow-lg transform scale-105"
                      : "text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-cyan-600 hover:to-blue-700 hover:shadow-lg px-5 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
                  }
                >
                  User Dashboard
                </NavLink>
              )}
              {user.role === "admin" && (
                <NavLink
                  to="/admin"
                  className={({ isActive }) =>
                    isActive
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-5 py-2 rounded-lg font-medium shadow-lg transform scale-105"
                      : "text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-cyan-600 hover:to-blue-700 hover:shadow-lg px-5 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
                  }
                >
                  Admin Dashboard
                </NavLink>
              )}
              {user.role === "staff" && (
                <NavLink
                  to="/staff"
                  className={({ isActive }) =>
                    isActive
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-5 py-2 rounded-lg font-medium shadow-lg transform scale-105"
                      : "text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-cyan-600 hover:to-blue-700 hover:shadow-lg px-5 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
                  }
                >
                  Staff Dashboard
                </NavLink>
              )}
            </>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                isActive
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-5 py-2 rounded-lg font-medium shadow-lg transform scale-105"
                  : "text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-cyan-600 hover:to-blue-700 hover:shadow-lg px-5 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
              }
            >
              Login
            </NavLink>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
