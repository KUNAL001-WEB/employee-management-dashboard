
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState
} from "react";

import EmployeeList from "./EmployeeList";
import EmployeeForm from "./EmployeeForm";
import EmployeeFilters from "./EmployeeFilters";
import { useEmployees } from "../context/EmployeeContext";

const Dashboard = () => {

  const {
    employees,
    loading,
    error,
    addEmployee,
    updateEmployee,
    handleViewEmployee,
    handleDeleteEmployee
  } = useEmployees();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  // Search and Filter States

  const [search, setSearch] = useState("");

  const [debounceSearch, setDebounceSearch] = useState("");

  const [department, setDepartment] = useState("All");

  const [status, setStatus] = useState("All");

  // Debouncing

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceSearch(search);
    }, 300);

    return () => clearTimeout(timer);

  }, [search])

  // Get Unique Departments
  const departments = useMemo(() => {

    return [
      ...new Set(
        employees.map((employee) => employee.department)
      )
    ];

  }, [employees]);

  // Search and Combined Filters

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const searchValue = debounceSearch.trim().toLowerCase();

      const matchesSearch = (employee.name || "").toLowerCase().includes(searchValue) ||
        (employee.email || "").toLowerCase().includes(searchValue);

      const matchesDepartment = department === "All" ||
        employee.department === department;

      const matchesStatus =
        status === "All" ||
        employee.status === status;

      return matchesSearch && matchesDepartment && matchesStatus;
    })
  }, [employees, debounceSearch, department, status]);


  // Employee Statistics
  const employeeStats = useMemo(() => {
    const totalEmployees = employees.length;

    const activeEmployees = employees.filter(
      (employee) => employee.status === "Active"
    ).length;

    const inactiveEmployees = employees.filter(
      (employee) => employee.status === "Inactive"
    ).length;

    return {
      totalEmployees,
      activeEmployees,
      inactiveEmployees
    };
  }, [employees]);

  // Add Employee
  const handleAddEmployee = useCallback(async (employee) => {
    const success = await addEmployee(employee);

    if (success) {
      setIsModalOpen(false);
    }

    return success;
  }, [addEmployee]);

  // Edit Employee
  const handleEditEmployee = useCallback((employee) => {
    setEditingEmployee(employee);
  }, []);

  // Update Employee

  const handleUpdateEmployee = useCallback(async (employee) => {
    const success = await updateEmployee(employee);

    if (success) {
      setEditingEmployee(null);
    }

    return success;
  }, [updateEmployee]);


  return (
    <main className="flex-1 min-w-0 p-[30px] max-[768px]:p-5">

      {/* Dashboard Header */}
      <div className="flex justify-between items-center flex-wrap gap-4">

        <div>
          <h1 className="text-[#172d4d] text-3xl font-bold">
            Dashboard Overview
          </h1>

          <p className="text-gray-500 mt-2">
            Welcome to your Employee Management Dashboard.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-[#2563eb] text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          + Add Employee
        </button>

      </div>

      {/* Employee Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 my-[25px]">

        <div className="bg-white p-[22px] rounded-[10px] shadow-sm">
          <p className="text-gray-500">Total Employees</p>
          <h2 className="text-[#172d4d] text-3xl font-bold mt-2">
            {employeeStats.totalEmployees}
          </h2>
        </div>

        <div className="bg-white p-[22px] rounded-[10px] shadow-sm">
          <p className="text-gray-500">Active Employees</p>
          <h2 className="text-green-600 text-3xl font-bold mt-2">
            {employeeStats.activeEmployees}
          </h2>
        </div>

        <div className="bg-white p-[22px] rounded-[10px] shadow-sm">
          <p className="text-gray-500">Inactive Employees</p>
          <h2 className="text-red-500 text-3xl font-bold mt-2">
            {employeeStats.inactiveEmployees}
          </h2>
        </div>

      </div>

      {/* Loading State */}
      {loading && (
        <p className="text-blue-600 font-medium my-5">
          Loading employees...
        </p>
      )}

      {/* Error Message */}
      {error && (
        <p className="bg-red-100 text-red-600 p-3 rounded-lg my-5">
          {error}
        </p>
      )}

      {/* Employee Search and Filters */}
      {!loading && !error && (
        <EmployeeFilters
          search={search}
          setSearch={setSearch}
          department={department}
          setDepartment={setDepartment}
          status={status}
          setStatus={setStatus}
          departments={departments}
        />
      )}

      {/* Employee List */}
      {!loading && !error && (
        <EmployeeList
          employees={filteredEmployees}
          onView={handleViewEmployee}
          onDelete={handleDeleteEmployee}
          onEdit={handleEditEmployee}
        />
      )}

      {/* Add Employee Modal */}
      {(isModalOpen || editingEmployee) && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">

          <div className="bg-white rounded-xl p-6 w-full max-w-lg">

            <EmployeeForm
              onAddEmployee={handleAddEmployee}
              onUpdateEmployee={handleUpdateEmployee}
              employeeToEdit={editingEmployee}
              onClose={() => {
                setIsModalOpen(false);
                setEditingEmployee(null);
              }
              }
            />

          </div>

        </div>
      )}

    </main>
  );
};

export default Dashboard;
