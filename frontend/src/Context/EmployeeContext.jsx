
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback
} from "react";

import {
  getEmployees,
  addEmployeeAPI
} from "../services/employeeService";

export const EmployeeContext = createContext(null);

// Custom Hook
export const useEmployees = () => {
  const context = useContext(EmployeeContext);

  if (!context) {
    throw new Error(
      "useEmployees must be used inside EmployeeProvider"
    );
  }

  return context;
};

// Provider
export const EmployeeProvider = ({ children }) => {

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Employees
useEffect(() => {
  const controller = new AbortController();

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getEmployees(controller.signal);

      setEmployees(data);

    } catch (error) {
      if (error.name !== "AbortError") {
        setError(error.message);
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  fetchEmployees();

  return () => controller.abort();

}, []);

  // View Employee
  const handleViewEmployee = useCallback((employee) => {
    alert(
      `Employee ID: ${employee.id}\n` +
      `Name: ${employee.name}\n` +
      `Department: ${employee.department}\n` +
      `Salary: ₹${employee.salary.toLocaleString("en-IN")}\n` +
      `Status: ${employee.status}`
    );
  }, []);

  // Add Employee
  const addEmployee = useCallback(async (employee) => {
    try {

      setError("");

      const newEmployee = await addEmployeeAPI(employee);

      setEmployees((prev) => [
        ...prev,
        newEmployee
      ]);

      return true;

    } catch (error) {
      setError(error.message);

      return false;

    }

  }, []);

  // Delete Employee
  const handleDeleteEmployee = useCallback((id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (confirmDelete) {
      setEmployees((prev) =>
        prev.filter((employee) => employee.id !== id)
      );
    }

  }, []);

  // Update Employee
  const updateEmployee = useCallback((updatedEmployee) => {
    setEmployees((prev) =>
      prev.map((employee) =>
        employee.id === updatedEmployee.id
          ? updatedEmployee
          : employee
      )
    );
  }, []);



  const value = {
    employees,
    setEmployees,

    loading,
    error,

    addEmployee,
    updateEmployee,

    handleViewEmployee,
    handleDeleteEmployee
  };

  return (
    <EmployeeContext.Provider value={value}>
      {children}
    </EmployeeContext.Provider>
  );
};


export default EmployeeProvider;