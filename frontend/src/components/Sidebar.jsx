
import { NavLink } from "react-router-dom";

const Sidebar = ({ isOpen, onClose }) => {

  const menuItems = [
    { name: "Dashboard", path: "/" },
    { name: "Employees", path: "/employees" },
    { name: "Add Employee", path: "/employees/add" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onClose}
          className="fixed inset-x-0 bottom-0 top-[70px] z-40 bg-black/30 lg:hidden"
        />
      )}

      <aside
        id="primary-navigation"
        className={`fixed inset-y-0 left-0 z-50 w-64 overflow-y-auto bg-white p-5 shadow-lg transition-transform duration-200 lg:static lg:min-h-screen lg:shrink-0 lg:translate-x-0 lg:shadow-sm ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#172d4d]">
            Menu
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="text-2xl leading-none text-gray-500 lg:hidden"
          >
            &times;
          </button>
        </div>

        <nav className="space-y-2">

          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={onClose}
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
    </>

  );
};

export default Sidebar;
