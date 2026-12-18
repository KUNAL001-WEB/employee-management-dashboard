import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import EmployeeForm from "../components/EmployeeForm";
import Modal from "../components/ui/Modal";

import {
  addEmployeeAsync,
} from "../features/employees/EmployeeSlice";

const AddEmployeePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleAddEmployee = async (employee) => {
    try {
      await dispatch(addEmployeeAsync(employee)).unwrap();
      return true;
    } catch (error) {
      console.error("Failed to add employee:", error);
      return false;
    }
  };

  const handleClose = () => {
    navigate("/employees");
  };

  return (
    <Modal isOpen onClose={handleClose} title="Add Employee">
      <EmployeeForm
        onAddEmployee={handleAddEmployee}
        onClose={handleClose}
      />
    </Modal>
  );
};

export default AddEmployeePage;