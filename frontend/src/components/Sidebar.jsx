
import { NavLink } from "react-router-dom";

const Sidebar = () => {

  const menuItems = [
    { name: "Dashboard", path: "/" },
    { name: "Employees", path: "/employees" },
    { name: "Add Employee", path: "/employees/add" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <aside className="w-64 min-h-screen bg-white p-5 shadow-sm">

      <h2 className="text-lg font-bold text-[#172d4d] mb-6">
        Menu
      </h2>

      <nav className="space-y-2">

        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg transition ${
                isActive
                  ? "bg-blue-100 text-blue-700 font-semibold"
                  : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}

      </nav>

    </aside>
  );
};

export default Sidebar;
