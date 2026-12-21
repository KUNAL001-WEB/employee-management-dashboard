import React from "react";
import EmployeeCard from "./EmployeeCard";
import Loader from "./ui/Loader";
import EmptyState from "./ui/EmptyState";
import ErrorState from "./ui/ErrorState";

const EmployeeList = ({
  employees,
  loading,
  error,
  onRetry,
  onView,
  onDelete,
  onEdit,
  showTitle = true,
}) => {

  // Loading State
  if (loading) {
    return <Loader message="Loading employees..." />;
  }

  return (
    <section className="mt-[35px]">

      {showTitle && (
        <h2 className="text-[#172d4d] text-xl font-bold mb-5">
          Employee List
        </h2>
      )}

      {error ? (
        <ErrorState onRetry={onRetry} />
      ) : employees.length === 0 ? (
        <EmptyState
          title="No Employees Found"
          message="There are currently no employees to display."
        />
      ) : (

        /* Employee Cards */
        <div className="grid grid-cols-3 gap-5 max-[768px]:grid-cols-2 max-[480px]:grid-cols-1">

          {employees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              onView={onView}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}

        </div>
      )}

    </section>
  );
};

export default EmployeeList;