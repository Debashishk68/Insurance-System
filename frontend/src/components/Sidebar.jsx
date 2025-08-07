import { Home, FileText, File, Menu, LogOut } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

const Sidebar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", icon: <Home size={20} />, path: "/dashboard" },
    { name: "Policy Details", icon: <FileText size={20} />, path: "/policy-details" },
    { name: "Add Policy", icon: <FileText size={20} />, path: "/add/insurance" },
    { name: "Add Claim", icon: <File size={20} />, path: "/add-claim" },
    { name: "Logout", icon: <LogOut size={20} />, path: "/logout" },
  ];

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="sm:hidden p-4 bg-white shadow sticky top-0 z-40">
        <button onClick={() => setOpen(true)}>
          <Menu size={24} />
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed sm:sticky top-0 left-0 h-screen w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out
        ${open ? "translate-x-0" : "-translate-x-full"} sm:translate-x-0 sm:block`}
      >
        <div className="h-screen flex flex-col px-6 py-8 overflow-y-auto">
          <h1 className="text-2xl font-bold mb-8 hidden sm:block">SecureInsure</h1>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-4 py-2 rounded-md transition-all
                    ${
                      isActive
                        ? "bg-blue-600 text-white font-semibold shadow"
                        : "text-gray-700 hover:bg-gray-100 hover:text-blue-600"
                    }`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto pt-10 text-sm text-gray-400">
            &copy; {new Date().getFullYear()} SecureInsure
          </div>
        </div>
      </aside>

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-40 sm:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
