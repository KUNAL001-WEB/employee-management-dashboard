
import React, { useEffect, useRef, useState } from "react";

const EmployeeForm = ({ onAddEmployee, onClose }) => {

  const nameInputRef = useRef(null);

  useEffect(() => {
    nameInputRef.current?.focus()

  }, [])



  const [formData, setFormData] = useState({
    name: "",
    department: "",
    salary: "",
    status: "Active"
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.department.trim() ||
      !formData.salary ||
      Number(formData.salary) <= 0
    ) {
      alert("Please enter valid employee details.");
      return;
    }

    const success = await onAddEmployee({
      ...formData,
      salary: Number(formData.salary)
    });

    if (success) {
      setFormData({
        name: "",
        department: "",
        salary: "",
        status: "Active"
      });
    }
  };

  return (
    <div className="w-full flex justify-center">

      <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-lg">

        <div className="flex justify-between items-center mb-5">

          <h2 className="text-xl font-bold text-[#172d4d]">
            Add New Employee
          </h2>

          <button
            onClick={onClose}
            type="button"
            className="text-gray-500 text-2xl hover:text-red-500"
          >
            &times;
          </button>

        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Employee Name */}

          <div>
            <label className="block text-sm font-medium mb-1">
              Employee Name
            </label>

            <input
              ref={nameInputRef}
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter employee name"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Department */}

          <div>
            <label className="block text-sm font-medium mb-1">
              Department
            </label>

            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Department</option>
              <option value="IT">IT</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
              <option value="Marketing">Marketing</option>
            </select>
          </div>

          {/* Salary */}

          <div>
            <label className="block text-sm font-medium mb-1">
              Salary
            </label>

            <input
              type="number"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              placeholder="Enter salary"
              min="1"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Status */}

          <div>
            <label className="block text-sm font-medium mb-1">
              Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          {/* Buttons */}

          <div className="flex gap-3 pt-3">

            <button
              type="button"
              onClick={onClose}
              className="w-full border border-gray-300 py-2 rounded-lg hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="w-full bg-[#2563eb] text-white py-2 rounded-lg hover:bg-blue-700"
            >
              Add Employee
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default EmployeeForm;


