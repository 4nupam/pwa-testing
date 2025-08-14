import React, { useEffect, useState, useCallback, useMemo } from "react";
import { FaHome } from "react-icons/fa";
import { MdBrunchDining } from "react-icons/md";
import { IoFastFood, IoNotificationsCircle } from "react-icons/io5";
import { useNavigate, useLocation } from "react-router-dom";
import Notification from "./Notification";

const Nav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Menu items are static → memoized to avoid recreation on each render
  const menuItems = useMemo(
    () => [
      { icon: <FaHome />, label: "Home", path: "/" },
      { icon: <MdBrunchDining />, label: "Dining", path: "/dining" },
      { icon: <IoFastFood />, label: "Cart", path: "/cart" },
    ],
    []
  );

  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, message: "Your table reservation is confirmed!", time: "2m ago" },
    { id: 2, message: "New seasonal menu launched 🍽️", time: "1h ago" },
  ]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Helper: get active index from path
  const getActiveIndex = useCallback(
    (path) => menuItems.findIndex((item) => item.path === path) ?? 0,
    [menuItems]
  );

  // Sync activeIndex with URL changes
  useEffect(() => {
    setActiveIndex(getActiveIndex(location.pathname));
  }, [location.pathname, getActiveIndex]);

  const handleNavigation = (index, path) => {
    setActiveIndex(index);
    navigate(path);
  };

  return (
    <nav className="flex justify-between w-full items-center bg-transparent fixed top-0 left-0 p-2 md:p-4 text-white z-50">
      {/* Logo */}
      <img
        src="/images/logo.png"
        alt="Logo"
        className="h-6 sm:h-10 cursor-pointer object-contain"
        onClick={() => handleNavigation(0, "/")}
      />

      {/* Menu */}
      <div className=" hidden md:flex items-center gap-3 sm:gap-8 bg-[var(--accent-color)] sm:p-2 rounded-lg">
        <ul className="flex gap-1 sm:gap-2">
          {menuItems.map((item, index) => {
            const isActive = activeIndex === index;
            return (
              <li
                key={item.path}
                className={`flex gap-1 sm:gap-2 items-center cursor-pointer rounded-md px-2 sm:px-4 py-1 sm:py-2 transition-all duration-300 text-sm sm:text-base 
                  ${isActive
                    ? "bg-[var(--secondary-color)] text-white"
                    : "hover:bg-[var(--secondary-color)]/70"
                  }`}
                onClick={() => handleNavigation(index, item.path)}
              >
                <span className="text-lg sm:text-xl">{item.icon}</span>
                <span className="hidden sm:block">{item.label}</span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Notifications */}
      <Notification
        isOpen={notifOpen}
        onToggle={() => setNotifOpen((prev) => !prev)}
        onClose={() => setNotifOpen(false)}
        notifications={notifications}
      />
    </nav>
  );
};

export default Nav;
