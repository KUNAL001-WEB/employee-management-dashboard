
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
import Button from "./ui/Button";
import Modal from "./ui/Modal";
import Loader from "./ui/Loader";
import ErrorState from "./ui/ErrorState";

const Dashboard = () => {

  const {
    employees,
    loading,
    error,
    loadError,
    addEmployee,
    updateEmployee,
    retryEmployees,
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

  // Sorting and Pagination states

  const [sortBy, setSortBy] = useState("name-asc");
  const [currentPage, setCurrentPage] = useState(1);
  const employeePerPage = 5;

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

  // Sorting Employees

  const sortedEmployees = useMemo(() => {

    const sorted = [...filteredEmployees];

    switch (sortBy) {

      case "name-asc":
        return sorted.sort((a, b) =>
          a.name.localeCompare(b.name)
        );

      case "name-desc":
        return sorted.sort((a, b) =>
          b.name.localeCompare(a.name)
        );

      case "department-asc":
        return sorted.sort((a, b) =>
          a.department.localeCompare(b.department)
        );

      case "department-desc":
        return sorted.sort((a, b) =>
          b.department.localeCompare(a.department)
        );

      case "salary-asc":
        return sorted.sort((a, b) =>
          a.salary - b.salary
        );

      case "salary-desc":
        return sorted.sort((a, b) =>
          b.salary - a.salary
        );

      default: return sorted;
    }
  }, [filteredEmployees, sortBy]);

  // Pagination Logic

  const totalPages = Math.ceil(
    sortedEmployees.length / employeePerPage
  );

  const startIndex = (currentPage - 1) * employeePerPage;

  const endIndex = startIndex + employeePerPage;
  const paginatedEmployees = sortedEmployees.slice(startIndex,
    endIndex
  );

  // Reset Page When Search, Filter or Sorting Changes

  useEffect(() => {

    setCurrentPage(1);

  }, [debounceSearch, department, status, sortBy]);

  // Handle Invalid Page After Employee Deletion

  useEffect(() => {

    if (totalPages === 0 && currentPage !== 1) {
      setCurrentPage(1);
    }
    else if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }

  }, [currentPage, totalPages]);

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

        <Button onClick={() => setIsModalOpen(true)}>
          + Add Employee
        </Button>

      </div>

      {/* Employee Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 my-[25px]">

        <div className="bg-white p-[22px] rounded-[10px] shadow-sm">
          <p className="text-gray-500">Total Employees</p>
          <h2 className="text-[#172d4d] text-3xl font-bold mt-2">
            {loading || loadError ? "—" : employeeStats.totalEmployees}
          </h2>
        </div>

        <div className="bg-white p-[22px] rounded-[10px] shadow-sm">
          <p className="text-gray-500">Active Employees</p>
          <h2 className="text-green-600 text-3xl font-bold mt-2">
            {loading || loadError ? "—" : employeeStats.activeEmployees}
          </h2>
        </div>

        <div className="bg-white p-[22px] rounded-[10px] shadow-sm">
          <p className="text-gray-500">Inactive Employees</p>
          <h2 className="text-red-500 text-3xl font-bold mt-2">
            {loading || loadError ? "—" : employeeStats.inactiveEmployees}
          </h2>
        </div>

      </div>

      {/* Loading State */}
      {loading && (
        <Loader message="Loading employees..." />
      )}

      {loadError && (
        <ErrorState onRetry={retryEmployees} />
      )}

      {/* Error Message */}
      {error && !loadError && (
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

      {/* Sorting UI */}

      {!loading && !loadError && !error && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 my-5">
          <h2 className="text-xl font-bold text-[#172d4d]">
            Employee List
          </h2>

          <div className="flex items-center gap-3">
            <label className="text-sm font-medium text-gray-600">
              Sort By:
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="name-asc">Name (A-Z)</option>
              <option value="name-desc">Name (Z-A)</option>
              <option value="department-asc">Department (A-Z)</option>
              <option value="department-desc">Department (Z-A)</option>
              <option value="salary-asc">Salary (Low to High)</option>
              <option value="salary-desc">Salary (High to Low)</option>
            </select>
          </div>
        </div>
      )}

      {/* Employee List */}
      {!loading && !error && (
        <EmployeeList
          employees={paginatedEmployees}
          onView={handleViewEmployee}
          onDelete={handleDeleteEmployee}
          onEdit={handleEditEmployee}
        />
      )}

      {totalPages > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-4 mt-6">

          <p className="text-sm text-gray-500">
            Showing {startIndex + 1} to{" "}
            {Math.min(endIndex, sortedEmployees.length)} of{" "}
            {sortedEmployees.length} employees
          </p>

          <div className="flex items-center gap-2">

            <button
              onClick={() =>
                setCurrentPage((prev) => prev - 1)
              }
              disabled={currentPage === 1}
              className="px-3 py-2 border rounded-lg text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100"
            >
              Previous
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (

              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-2 rounded-lg text-sm border ${currentPage === page
                  ? "bg-[#172d4d] text-white border-[#172d4d]"
                  : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
              >
                {page}
              </button>

            ))}

            <button
              onClick={() =>
                setCurrentPage((prev) => prev + 1)
              }
              disabled={currentPage === totalPages}
              className="px-3 py-2 border rounded-lg text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100"
            >
              Next
            </button>

          </div>

        </div>
      )}

      {/* Add Employee Modal */}
            <Modal
        isOpen={isModalOpen || !!editingEmployee}
        onClose={() => {
          setIsModalOpen(false);
          setEditingEmployee(null);
        }}
        title={editingEmployee ? "Edit Employee" : "Add Employee"}
      >
        <EmployeeForm
          onAddEmployee={handleAddEmployee}
          onUpdateEmployee={handleUpdateEmployee}
          employeeToEdit={editingEmployee}
          onClose={() => {
            setIsModalOpen(false);
            setEditingEmployee(null);
          }}
        />
      </Modal>

    </main>
  );
};

export default Dashboard;