import React from "react";

const EmployeePagination = ({
  currentPage,
  totalPages,
  onPageChange,
  startIndex,
  endIndex,
  totalEmployees,
}) => {
  const firstEmployee = totalEmployees === 0 ? 0 : startIndex + 1;
  const lastEmployee = Math.min(endIndex, totalEmployees);

  return (
    <div className="flex flex-wrap justify-between items-center gap-4 mt-6">
      <p className="text-sm text-gray-500">
        Showing {firstEmployee} to {lastEmployee} of {totalEmployees} employees
      </p>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-md border border-gray-300
            disabled:opacity-50 disabled:cursor-not-allowed
            hover:bg-gray-100"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, index) => {
            const pageNumber = index + 1;

            return (
              <button
                key={pageNumber}
                onClick={() => onPageChange(pageNumber)}
                aria-current={currentPage === pageNumber ? "page" : undefined}
                className={`px-4 py-2 rounded-md border
                  ${
                    currentPage === pageNumber
                      ? "bg-blue-600 text-white border-blue-600"
                      : "border-gray-300 hover:bg-gray-100"
                  }`}
              >
                {pageNumber}
              </button>
            );
          })}

          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-md border border-gray-300
            disabled:opacity-50 disabled:cursor-not-allowed
            hover:bg-gray-100"
          >
            Next
          </button>
        </div>
      )}

    </div>
  );
};

export default EmployeePagination;