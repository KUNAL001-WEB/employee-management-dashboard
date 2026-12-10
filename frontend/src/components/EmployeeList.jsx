
import React from "react";
import EmployeeCard from "./EmployeeCard";
import { useEmployees } from "../context/EmployeeContext";

const EmployeeList = () => {
  const {
    employees,
    loading,
    error,
    handleViewEmployee,
    handleDeleteEmployee,
  } = useEmployees();

  // Loading state
  if (loading) {
    return (
      <section className="mt-[35px]">
        <p className="text-center text-gray-500">
          Loading employees...
        </p>
      </section>
    );
  }

  return (
    <section className="mt-[35px]">
      <h2 className="text-[#172d4d] text-xl font-bold mb-5">
        Employee List
      </h2>

      {/* API Error */}
      {error && (
        <p className="text-red-500 mb-4">
          {error}
        </p>
      )}

      {/* Empty State */}
      {employees.length === 0 ? (
        <div className="bg-white text-center rounded-[10px] shadow-sm p-8">
          <h3 className="text-lg font-semibold text-[#172d4d]">
            No Employees Found
          </h3>

          <p className="text-gray-500 mt-2">
            There are currently no employees to display.
          </p>
        </div>
      ) : (
        /* Employee Cards */
        <div className="grid grid-cols-3 gap-5 max-[768px]:grid-cols-2 max-[480px]:grid-cols-1">
          {employees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              onView={handleViewEmployee}
              onDelete={handleDeleteEmployee}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default EmployeeList;
