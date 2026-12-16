
import EmployeeForm from "../components/EmployeeForm";
import { useNavigate } from "react-router-dom";
import { useEmployees } from "../context/EmployeeContext";
import Modal from "../components/ui/Modal";

const AddEmployeePage = () => {

  const navigate = useNavigate();

  const { addEmployee } = useEmployees();

  const handleAddEmployee = async (employee) => {
    return addEmployee({
      ...employee,
      id: Date.now()
    });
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
