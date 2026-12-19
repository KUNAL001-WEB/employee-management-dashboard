
import React from "react";
import Button from "./ui/Button";

const EmployeeCard = ({ employee, onView, onDelete, onEdit }) => {

  return (
    <div className="bg-white p-5 rounded-[10px] shadow-sm">

      <h3 className="text-[#172d4d] text-2xl font-bold mb-5">
        {employee.name}
      </h3>

      <p className="text-gray-500 text-sm mt-2">
        {employee.email || "Email not available"}
      </p>
      <p className="text-gray-500 text-sm mb-2">
        Employee ID: {employee.id}
      </p>

      <p className="mb-2">
        Department: {employee.department}
      </p>

      <p className="mb-3">
        Salary: ₹{Number(employee.salary).toLocaleString("en-IN")}
      </p>

      <span
        className={`px-3 py-[5px] rounded-full text-[13px] ${employee.status === "Active"
          ? "bg-green-100 text-green-800"
          : "bg-red-100 text-red-800"
          }`}
      >
        {employee.status}
      </span>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 mt-4">

        {/* View Button */}
        <Button
          onClick={() => onView(employee)}
          variant="primary"
        >
          View
        </Button>

        {/* Edit Button */}
        <Button
          onClick={() => onEdit(employee)}
          variant="secondary"
        >
          Edit
        </Button>

        {/* Delete Button */}
        <Button
          onClick={() => onDelete(employee.id)}
          variant="danger"
        >
          Delete
        </Button>

      </div>

    </div>
  );
};

export default React.memo(EmployeeCard);
