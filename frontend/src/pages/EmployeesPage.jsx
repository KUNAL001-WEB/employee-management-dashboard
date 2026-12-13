
import { useNavigate } from "react-router-dom";
import EmployeeList from "../components/EmployeeList";
import { useEmployees } from "../context/EmployeeContext";

const EmployeesPage = () => {
  const navigate = useNavigate();
  const {
    employees,
    loading,
    error,
    handleViewEmployee,
    handleDeleteEmployee
  } = useEmployees();

  return (
    <div>

      <h1 className="text-2xl font-bold text-[#172d4d] mb-6">
        All Employees
      </h1>

      <EmployeeList
        employees={employees}
        loading={loading}
        error={error}
        onView={handleViewEmployee}
        onDelete={handleDeleteEmployee}
        onEdit={(employee) => navigate(`/employees/edit/${employee.id}`)}
      />

    </div>
  );
};

export default EmployeesPage;
