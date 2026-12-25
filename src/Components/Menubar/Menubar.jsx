
import React, { useContext, useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { AppContext } from "../../Context/AppContext.jsx";
import { assets } from "../../assets/assets";

const NavItems = [
  { name: "Dashboard", path: "/dashboard" , roles: ["ROLE_CUSTOMER","ROLE_ADMIN"]},
  { name: "Explore", path: "/explore" , roles: ["ROLE_CUSTOMER", "ROLE_ADMIN"]},
  { name: "Manage Items", path: "/items" , roles: ["ROLE_ADMIN"]},
  { name: "Manage Categories", path: "/category" , roles: ["ROLE_ADMIN"]},
  {name:"Manage Users", path:"/users" , roles: ["ROLE_ADMIN"] },
  { name: "Order History", path: "/orders", roles: ["ROLE_CUSTOMER", "ROLE_ADMIN"]}
];

const Menubar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const { setAuthData , auth } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();

  // Close menus when the route changes
  useEffect(() => {
    setMenuOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  
const userRole = auth?.role;
const filteredNavItems = NavItems.filter((item) =>
  item.roles.includes(userRole)
);


  // Navigation link styling
  const getLinkClass = ({ isActive }) =>
    `block rounded-lg px-3 py-2 text-sm font-medium no-underline transition-colors duration-200 ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-700 hover:bg-blue-100 hover:text-blue-700"
    }`;

  // Logout
  const logout = () => {
    localStorage.removeItem("jwt");
    localStorage.removeItem("role");

    setAuthData(null, null);
    setMenuOpen(false);
    setProfileOpen(false);

    navigate("/login", { replace: true });
  };

  return (
    <nav className="relative z-50 w-full border-b border-gray-200 bg-white shadow-sm">

      {/* Main Navbar */}
      <div className="mx-auto flex min-h-[64px] max-w-screen-2xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <NavLink
          to="/dashboard"
          className="shrink-0"
          aria-label="Go to Dashboard"
        >
          <img
            src={assets.logo}
            alt="Website Logo"
            className="h-10 w-auto object-contain"
          />
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {filteredNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={getLinkClass}
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Right Actions */}
        <div className="ml-auto flex shrink-0 items-center gap-3">

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 hover:bg-gray-100"
              aria-label="Profile menu"
              aria-expanded={profileOpen}
            >
              <img
                src={assets.profile}
                alt=""
                className="h-8 w-8 rounded-full object-cover"
              />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 rounded-lg border border-gray-200 bg-white p-2 shadow-lg">

                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-gray-100"
                >
                  Settings
                </button>

                <button
                  type="button"
                  onClick={() => setProfileOpen(false)}
                  className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-gray-100"
                >
                  Activity Log
                </button>

                <div className="my-1 border-t border-gray-200" />

                <button
                  type="button"
                  onClick={logout}
                  className="w-full rounded-md px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile / Tablet Burger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-2xl text-gray-800 hover:bg-gray-100 lg:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation */}
      <div
        id="mobile-navigation"
        className={`absolute left-0 top-full w-full border-b border-gray-200 bg-white shadow-lg lg:hidden ${
          menuOpen ? "block" : "hidden"
        }`}
      >
        <div className="mx-auto flex max-w-screen-2xl flex-col gap-1 p-4 sm:px-6">
          {filteredNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={getLinkClass}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Menubar;
