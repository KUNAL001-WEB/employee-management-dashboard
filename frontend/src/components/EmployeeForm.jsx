import React, { useEffect, useRef, useState } from "react";

import Input from "./ui/Input";
import Button from "./ui/Button";

const EmployeeForm = ({
  onAddEmployee,
  onUpdateEmployee,
  onClose,
  employeeToEdit
}) => {

  const [formData, setFormData] = useState({
    name: employeeToEdit?.name || "",
    email: employeeToEdit?.email || "",
    department: employeeToEdit?.department || "",
    salary: employeeToEdit?.salary ?? "",
    status: employeeToEdit?.status || "Active"
  });

  const [errors, setErrors] = useState({});

  const nameInputRef = useRef(null);

  // Automatically focus employee name
  useEffect(() => {

    nameInputRef.current?.focus();

  }, []);

  // Update form when editing employee
  useEffect(() => {

    setFormData({
      name: employeeToEdit?.name || "",
      email: employeeToEdit?.email || "",
      department: employeeToEdit?.department || "",
      salary: employeeToEdit?.salary ?? "",
      status: employeeToEdit?.status || "Active"
    });

    setErrors({});

  }, [employeeToEdit]);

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
    }));

  };

  // Validate form
  const validateForm = () => {

    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {

      newErrors.email = "Email is required";

    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {

      newErrors.email = "Enter a valid email address";

    }

    if (!formData.department.trim()) {
      newErrors.department = "Department is required";
    }

    if (formData.salary === "") {

      newErrors.salary = "Salary is required";

    } else if (
      !Number.isFinite(Number(formData.salary)) ||
      Number(formData.salary) <= 0
    ) {

      newErrors.salary = "Salary must be greater than 0";

    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;

  };

  // Handle form submission
  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const employeeData = {
      ...formData,
      salary: Number(formData.salary)
    };

    try {

      if (employeeToEdit) {

        const success = await onUpdateEmployee({
          ...employeeData,
          id: employeeToEdit.id
        });

        if (success) {
          onClose();
        }

      } else {

        const success = await onAddEmployee(employeeData);

        if (success) {
          onClose();
        }

      }

    } catch (error) {

      console.error("Employee submission failed:", error);

    }

  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Employee Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Enter employee name"
        error={errors.name}
        inputRef={nameInputRef}
      />

      <Input
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Enter employee email"
        error={errors.email}
      />

      <Input
        label="Department"
        name="department"
        value={formData.department}
        onChange={handleChange}
        placeholder="Enter department"
        error={errors.department}
      />

      <Input
        label="Salary"
        name="salary"
        type="number"
        value={formData.salary}
        onChange={handleChange}
        placeholder="Enter salary"
        error={errors.salary}
      />

      <div>
        <label
          htmlFor="employee-status"
          className="block text-sm font-medium mb-2"
        >
          Status
        </label>
        <select
          id="employee-status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="flex gap-3 pt-3">
        <Button type="submit" className="flex-1">
          {employeeToEdit ? "Update Employee" : "Add Employee"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={onClose}
          className="flex-1"
        >
          Cancel
        </Button>
      </div>
    </form>
  );

};

export default EmployeeForm;