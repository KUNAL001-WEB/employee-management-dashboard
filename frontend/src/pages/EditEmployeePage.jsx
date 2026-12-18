import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import EmployeeForm from "../components/EmployeeForm";
import ErrorState from "../components/ui/ErrorState";
import Loader from "../components/ui/Loader";
import Modal from "../components/ui/Modal";

import {
  fetchEmployees,
  updateEmployeeAsync,
} from "../features/employees/EmployeeSlice";

const EditEmployeePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { employees, loading, error } = useSelector(
    (state) => state.employees
  );

  // Fetch employees if page is opened directly
  useEffect(() => {
    if (employees.length === 0) {
      dispatch(fetchEmployees());
    }
  }, [dispatch, employees.length]);

  const employee = employees.find(
    (item) => String(item.id) === String(id)
  );

  const handleClose = () => navigate("/employees");

  // Update employee
  const handleUpdateEmployee = async (updatedEmployee) => {
    try {
      await dispatch(
        updateEmployeeAsync(updatedEmployee)
      ).unwrap();

      return true;
    } catch (error) {
      console.error("Failed to update employee:", error);
      return false;
    }
  };

  if (loading && employees.length === 0) {
    return <Loader message="Loading employee..." />;
  }

  if (error && employees.length === 0) {
    return (
      <ErrorState
        message={error}
        onRetry={() => dispatch(fetchEmployees())}
      />
    );
  }

  if (!employee) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h1 className="text-2xl font-bold text-[#172d4d]">
          Employee Not Found
        </h1>

        <p className="mt-2 text-gray-600">
          This employee may have been deleted.
        </p>

        <button
          type="button"
          onClick={handleClose}
          className="mt-4 text-blue-600 hover:underline"
        >
          Back to Employees
        </button>
      </div>
    );
  }

  return (
    <Modal isOpen onClose={handleClose} title="Edit Employee">
      <EmployeeForm
        employeeToEdit={employee}
        onUpdateEmployee={handleUpdateEmployee}
        onClose={handleClose}
      />
    </Modal>
  );
};

export default EditEmployeePage;