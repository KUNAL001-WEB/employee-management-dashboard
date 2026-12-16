
import { useNavigate } from "react-router-dom";
import EmployeeList from "../components/EmployeeList";
import { useEmployees } from "../context/EmployeeContext";

const EmployeesPage = () => {
  const navigate = useNavigate();
  const {
    employees,
    loading,
    loadError,
    retryEmployees,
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
        error={loadError}
        onRetry={retryEmployees}
        onView={handleViewEmployee}
        onDelete={handleDeleteEmployee}
        onEdit={(employee) => navigate(`/employees/edit/${employee.id}`)}
      />

    </div>
  );
};

export default EmployeesPage;
