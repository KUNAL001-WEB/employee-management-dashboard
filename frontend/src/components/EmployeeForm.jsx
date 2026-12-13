
import React, { useEffect, useRef, useState } from "react";

const EmployeeForm = ({ onAddEmployee, onUpdateEmployee, onClose, employeeToEdit }) => {

  const [formData, setFormData] = useState({
    name: employeeToEdit?.name || "",
    email: employeeToEdit?.email || "",
    department: employeeToEdit?.department || "",
    salary: employeeToEdit?.salary ?? "",
    status: employeeToEdit?.status || "Active"
  });

  // Store validation errors
  const [errors, setErrors] = useState({})

  const nameInputRef = useRef(null);

  useEffect(() => {
    nameInputRef.current?.focus()

  }, [])

  useEffect(() => {
    setFormData({
      name: employeeToEdit?.name || "",
      email: employeeToEdit?.email || "",
      department: employeeToEdit?.department || "",
      salary: employeeToEdit?.salary ?? "",
      status: employeeToEdit?.status || "Active"
    })
    setErrors({})
  }, [employeeToEdit])

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));

    setErrors((prevData) => ({
      ...prevData,
      [name]: ""
    }))
  };

  // Validate form
  const validateForm = () => {

    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address"
    }

    if (!formData.department.trim()) {
      newErrors.department = "Department is required"
    }

    if (formData.salary === "") {
      newErrors.salary = "salary is required"
    } else if (
      !Number.isFinite(Number(formData.salary)) ||
      Number(formData.salary) <= 0
    ) {
      newErrors.salary = "Salary must be greater than 0"
    }
    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return
    }

    const employeeData = {
      ...formData,
      salary: Number(formData.salary)
    }

    try {
      if (employeeToEdit) {
        const success = await onUpdateEmployee({
          ...employeeData,
          id: employeeToEdit.id
        })
        if (success) {
          onClose()
        }
      } else {
        const success = await onAddEmployee(employeeData)
        if (success) {
          onClose()
        }
      }
    } catch (error) {
      console.error("Employee submission failed:", error)
    }
  };

   return (

    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

      <div className="bg-white w-full max-w-lg rounded-xl p-6 shadow-lg">

        <h2 className="text-[#172d4d] text-2xl font-bold mb-6">

          {employeeToEdit ? "Edit Employee" : "Add Employee"}

        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Employee Name */}
          <div>

            <label className="block text-sm font-medium mb-2">
              Employee Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter employee name"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {errors.name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.name}
              </p>
            )}

          </div>

          {/* Email */}
          <div>

            <label className="block text-sm font-medium mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter employee email"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email}
              </p>
            )}

          </div>

          {/* Department */}
          <div>

            <label className="block text-sm font-medium mb-2">
              Department
            </label>

            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              placeholder="Enter department"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {errors.department && (
              <p className="text-red-500 text-sm mt-1">
                {errors.department}
              </p>
            )}

          </div>

          {/* Salary */}
          <div>

            <label className="block text-sm font-medium mb-2">
              Salary
            </label>

            <input
              type="number"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              placeholder="Enter salary"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            />

            {errors.salary && (
              <p className="text-red-500 text-sm mt-1">
                {errors.salary}
              </p>
            )}

          </div>

          {/* Status */}
          <div>

            <label className="block text-sm font-medium mb-2">
              Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
            >

              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>

            </select>

          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-3">

            <button
              type="submit"
              className="flex-1 bg-[#2563eb] text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >

              {employeeToEdit ? "Update Employee" : "Add Employee"}

            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition"
            >

              Cancel

            </button>

          </div>

        </form>

      </div>

    </div>

  )
}

export default EmployeeForm