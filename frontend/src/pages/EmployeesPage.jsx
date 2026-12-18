import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import EmployeeList from "../components/EmployeeList";

import {
  fetchEmployees,
  deleteEmployeeAsync,
} from "../features/employees/EmployeeSlice";

const EmployeesPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { employees, loading, error } = useSelector(
    (state) => state.employees
  );

  // Fetch employees
  useEffect(() => {
    dispatch(fetchEmployees());
  }, [dispatch]);

  // View employee
  const handleViewEmployee = (employee) => {
    alert(`
      ID: ${employee.id}
      Name: ${employee.name}
      Email: ${employee.email}
      Department: ${employee.department}
      Salary: ${employee.salary}
      Status: ${employee.status}
    `);
  };

  // Delete employee
  const handleDeleteEmployee = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return false;

    try {
      await dispatch(deleteEmployeeAsync(id)).unwrap();
      return true;
    } catch (error) {
      alert(error || "Failed to delete employee");
      return false;
    }
  };

  // Retry API
  const retryEmployees = () => {
    dispatch(fetchEmployees());
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#172d4d] mb-6">
        All Employees
      </h1>

      <EmployeeList
        employees={employees}
        loading={loading}
        error={error}
        onRetry={retryEmployees}
        onView={handleViewEmployee}
        onDelete={handleDeleteEmployee}
        onEdit={(employee) =>
          navigate(`/employees/edit/${employee.id}`)
        }
      />
    </div>
  );
};

export default EmployeesPage;