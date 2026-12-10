
import EmployeeForm from "../components/EmployeeForm";
import { useNavigate } from "react-router-dom";
import { useEmployees } from "../context/EmployeeContext";

const AddEmployeePage = () => {

  const navigate = useNavigate();

  const { addEmployee } = useEmployees();

  const handleAddEmployee = (employee) => {

    addEmployee({
      ...employee,
      id: Date.now()
    });

    navigate("/employees");
  };

  const handleClose = () => {
    navigate("/employees");
  };

  return (
    <div>

      <h1 className="text-2xl font-bold text-[#172d4d] mb-6">
        Add New Employee
      </h1>

      <EmployeeForm
        onAddEmployee={handleAddEmployee}
        onClose={handleClose}
      />

    </div>
  );
};

export default AddEmployeePage;
