import React, { useEffect, useState, useCallback, useMemo } from "react";
import { FaHome } from "react-icons/fa";
import { MdBrunchDining } from "react-icons/md";
import { IoFastFood } from "react-icons/io5";
import { useNavigate, useLocation } from "react-router-dom";

const Nav2 = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = useMemo(
    () => [
      { icon: <FaHome />, label: "Home", path: "/" },
      { icon: <MdBrunchDining />, label: "Dining", path: "/dining" },
      { icon: <IoFastFood />, label: "Cart", path: "/cart" },
    ],
    []
  );

  const [activeIndex, setActiveIndex] = useState(0);

  const getActiveIndex = useCallback(
    (path) => menuItems.findIndex((item) => item.path === path) ?? 0,
    [menuItems]
  );

  useEffect(() => {
    setActiveIndex(getActiveIndex(location.pathname));
  }, [location.pathname, getActiveIndex]);

  const handleNavigation = (index, path) => {
    setActiveIndex(index);
    navigate(path);
  };

  return (
    <nav className="fixed bottom-4 left-1/2 rounded-md -translate-x-1/2 gap-3 flex justify-around items-center py-2 px-3 shadow-xl  z-50 md:hidden backdrop-blur-md bg-opacity-90">
      {menuItems.map((item, index) => {
        const isActive = activeIndex === index;
        return (
          <li
            key={item.path}
            className={`flex gap-1 sm:gap-2 items-center cursor-pointer rounded-md px-2 sm:px-4 py-1 sm:py-2 transition-all duration-300 text-sm sm:text-base 
                  ${
                    isActive
                      ? "bg-[var(--secondary-color)] text-white"
                      : "hover:bg-[var(--secondary-color)]/70"
                  }`}
            onClick={() => handleNavigation(index, item.path)}
          >
            <span className="text-lg sm:text-xl">{item.icon}</span>
            <span className="block">{item.label}</span>
          </li>
        );
      })}
    </nav>
  );
};

export default Nav2;
