
import React from "react";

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
        <button
          onClick={() => onView(employee)}
          className="flex-1 bg-[#2563eb] text-white py-2 px-3 rounded-lg hover:bg-blue-700"
        >
          View Details
        </button>

        {/* Edit Button */}
        <button
          onClick={() => onEdit(employee)}
          className="flex-1 bg-yellow-500 text-white py-2 px-3 rounded-lg hover:bg-yellow-600"
        >
          Edit
        </button>

        {/* Delete Button */}
        <button
          onClick={() => onDelete(employee.id)}
          className="flex-1 bg-red-500 text-white py-2 px-3 rounded-lg hover:bg-red-600"
        >
          Delete
        </button>

      </div>

    </div>
  );
};

export default EmployeeCard;
