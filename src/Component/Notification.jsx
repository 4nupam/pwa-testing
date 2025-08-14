import React, { useRef, useEffect } from "react";
import { FaBell, FaTimes } from "react-icons/fa";

const Notification = ({
  isOpen,
  onToggle,
  onClose,
  notifications = [],
}) => {
  const notifRef = useRef(null);

  // Close notification when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        onClose?.();
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  return (
    <div className="relative inline-block">
      {/* Bell Icon */}
      <button
        onClick={onToggle}
        className="relative p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition"
      >
        <FaBell className="text-gray-700 text-xl" />
        {notifications.length > 0 && (
          <span className="absolute top-1 right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
            {notifications.length}
          </span>
        )}
      </button>

      {/* Notification Panel */}
      {isOpen && (
        <div
          ref={notifRef}
          className="absolute right-0 mt-3 w-80 bg-white shadow-lg rounded-lg border border-gray-200 overflow-hidden animate-slideDown z-50"
        >
          {/* Header */}
          <div className="flex justify-between items-center px-4 py-2 border-b">
            <h3 className="font-semibold text-gray-800">Notifications</h3>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <FaTimes />
            </button>
          </div>

          {/* Notification List */}
          <ul className="max-h-60 overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.map((notif) => (
                <li
                  key={notif.id}
                  className="px-4 py-3 hover:bg-gray-50 transition border-b last:border-b-0"
                >
                  <p className="text-sm text-gray-700">{notif.message}</p>
                  <span className="text-xs text-gray-500">{notif.time}</span>
                </li>
              ))
            ) : (
              <li className="px-4 py-3 text-gray-500 text-sm text-center">
                No new notifications
              </li>
            )}
          </ul>
        </div>
      )}

      {/* Animation styles */}
      <style>{`
        @keyframes slideDown {
          0% { transform: translateY(-10px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-slideDown {
          animation: slideDown 0.25s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Notification;
