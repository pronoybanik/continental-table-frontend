import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../../Providers/AuthProvider";
import { FaCartArrowDown } from "react-icons/fa";
import useCart from "../../../Hooks/useCart";
import useAdmin from "../../../Hooks/useAdmin";

const NavBar = () => {
  const { user, logOut } = useContext(AuthContext);
  const [cart] = useCart();
  const [isAdmin] = useAdmin();

  const handleLogOut = () => {
    logOut();
  };

  const navOption = (
    <>
      <li>
        <Link to="/" className="text-slate-700 hover:text-orange-600 font-semibold px-4 py-2 rounded-full hover:bg-orange-50 transition-all duration-300">
          Home
        </Link>
      </li>
      <li>
        <Link to="/menu" className="text-slate-700 hover:text-orange-600 font-semibold px-4 py-2 rounded-full hover:bg-orange-50 transition-all duration-300">
          Menu
        </Link>
      </li>
      <li>
        <Link to="/order" className="text-slate-700 hover:text-orange-600 font-semibold px-4 py-2 rounded-full hover:bg-orange-50 transition-all duration-300">
          Order Food
        </Link>
      </li>
      {user ? (
        isAdmin ? (
          <>
            <li>
              <Link to="/dashboard/adminHome" className="text-slate-700 hover:text-orange-600 font-semibold px-4 py-2 rounded-full hover:bg-orange-50 transition-all duration-300">
                Admin Dashboard
              </Link>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link to="/dashboard/userHome" className="text-slate-700 hover:text-orange-600 font-semibold px-4 py-2 rounded-full hover:bg-orange-50 transition-all duration-300">
                User Dashboard
              </Link>
            </li>
            <li>
              <Link to="/dashboard/cart">
                <button className="btn btn-sm bg-gradient-to-r from-orange-500 to-rose-500 text-white border-0 rounded-full px-4 shadow-md shadow-orange-500/30 hover:shadow-lg hover:shadow-orange-500/40 transition-all">
                  <FaCartArrowDown />
                  <div className="badge badge-secondary bg-white text-orange-600 border-0 font-bold">+{cart.length}</div>
                </button>
              </Link>
            </li>
          </>
        )
      ) : null}
      {user ? (
        <button onClick={handleLogOut} className="btn btn-sm bg-gradient-to-r from-rose-500 to-pink-500 text-white border-0 rounded-full px-5 font-bold shadow-md shadow-rose-500/30 hover:shadow-lg transition-all">
          Log Out
        </button>
      ) : (
        <>
          <li>
            <Link to="/login" className="text-slate-700 hover:text-orange-600 font-semibold px-4 py-2 rounded-full hover:bg-orange-50 transition-all duration-300">
              Login
            </Link>
          </li>
          <li>
            <Link to="/signUp" className="btn btn-sm bg-gradient-to-r from-orange-500 to-rose-500 text-white border-0 rounded-full px-5 font-bold shadow-md shadow-orange-500/30 hover:shadow-lg hover:shadow-orange-500/40 transition-all">
              Sign Up
            </Link>
          </li>
        </>
      )}
    </>
  );

  return (
    <div className="navbar fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-xl shadow-lg shadow-orange-100/50 border-b border-orange-100">
      <div className="max-w-screen-2xl mx-auto w-full flex items-center justify-between px-4 lg:px-8">
        <div className="navbar-start flex items-center gap-2">
          <div className="dropdown">
            {/* Mobile mode Navbar */}
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden text-orange-600 hover:bg-orange-50 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow-2xl shadow-orange-100 bg-white rounded-2xl w-56 border border-orange-100"
            >
              {navOption}
            </ul>
          </div>
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 via-rose-400 to-amber-400 flex items-center justify-center text-2xl shadow-lg shadow-orange-300/50 group-hover:rotate-6 transition-transform duration-300">
              🍽️
            </div>
            <div>
              <p className="font-extrabold text-xl bg-gradient-to-r from-orange-600 to-rose-500 bg-clip-text text-transparent leading-tight">
                Continental Table
              </p>
              <p className="text-xs font-bold uppercase tracking-widest text-teal-500">
                Fresh • Bright • Delicious
              </p>
            </div>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 items-center gap-1">{navOption}</ul>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
