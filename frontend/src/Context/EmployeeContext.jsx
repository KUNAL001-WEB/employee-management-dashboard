
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback
} from "react";

import initialEmployees from "../data/employees";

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

  const [employees, setEmployees] = useState(initialEmployees);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
  const addEmployee = useCallback((employee) => {
    setEmployees((prev) => [
      ...prev,
      {
        ...employee,
        id: Date.now()
      }
    ]);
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

  // Fetch Employees
  useEffect(() => {

    const controller = new AbortController();

    const fetchEmployees = async () => {

      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://dummyjson.com/users?limit=10",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Something went wrong");
        }

        const data = await response.json();

        const formattedEmployees = data.users.map((user) => ({
          id: user.id,
          name: `${user.firstName} ${user.lastName}`,
          email: user.email,
          department: user.company?.department || "General",
          salary: Math.floor(Math.random() * 50000) + 20000,
          status: user.id % 2 === 0 ? "Active" : "Inactive"
        }));

        setEmployees(formattedEmployees);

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
