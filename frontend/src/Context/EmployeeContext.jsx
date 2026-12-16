
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback
} from "react";

import {
  getEmployees,
  addEmployeeAPI,
  updateEmployeeAPI,
  deleteEmployeeAPI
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
  const [loadError, setLoadError] = useState("");

  const fetchEmployees = useCallback(async (signal) => {
    try {
      setLoading(true);
      setError("");
      setLoadError("");

      const data = await getEmployees(signal);
      setEmployees(data);
      return true;
    } catch (fetchError) {
      if (fetchError.name !== "AbortError") {
        setLoadError(fetchError.message);
        setError(fetchError.message);
      }
      return false;
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchEmployees(controller.signal);
    return () => controller.abort();
  }, [fetchEmployees]);

  const retryEmployees = useCallback(
    () => fetchEmployees(),
    [fetchEmployees]
  );

  // View Employee
  const handleViewEmployee = useCallback((employee) => {
    alert(
      `Employee ID: ${employee.id}\n` +
      `Name: ${employee.name}\n` +
      `Email: ${employee.email || "Not Available"}\n` +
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
  }, [])

  // Delete Employee
  const handleDeleteEmployee = useCallback(async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return false;

    try {
      setError("");

      await deleteEmployeeAPI(id);

      setEmployees((prev) =>
        prev.filter(
          (employee) => String(employee.id) !== String(id)
        )
      );

      return true;
    } catch (error) {
      setError(error.message);
      return false;
    }

  }, []);

  // Update Employee
  const updateEmployee = useCallback(async (updatedEmployee) => {
    try {
      setError("");

      const updatedData = await updateEmployeeAPI(
        updatedEmployee.id,
        updatedEmployee
      );

      setEmployees((prev) =>
        prev.map((employee) =>
          String(employee.id) === String(updatedData.id)
            ? { ...employee, ...updatedData }
            : employee
        )
      );

      return true;

    } catch (error) {
      setError(error.message);
      return false;
    }
  }, []);



  const value = {
    employees,
    setEmployees,

    loading,
    error,
    loadError,

    addEmployee,
    updateEmployee,
    retryEmployees,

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