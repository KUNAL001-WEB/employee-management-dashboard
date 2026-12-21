import React from "react";

const getVisiblePages = (currentPage, totalPages) => {
  const firstPage = Math.max(1, currentPage - 1);
  const lastPage = Math.min(totalPages, currentPage + 1);
  const pages = [];

  if (firstPage > 1) {
    pages.push(1);
    if (firstPage > 2) pages.push("start-ellipsis");
  }

  for (let page = firstPage; page <= lastPage; page += 1) {
    pages.push(page);
  }

  if (lastPage < totalPages) {
    if (lastPage < totalPages - 1) pages.push("end-ellipsis");
    pages.push(totalPages);
  }

  return pages;
};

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
  const visiblePages = getVisiblePages(currentPage, totalPages);

  return (
    <div className="flex flex-wrap justify-between items-center gap-4 mt-6">
      <p className="text-sm text-gray-500">
        Showing {firstEmployee} to {lastEmployee} of {totalEmployees} employees
      </p>

      {totalPages > 1 && (
        <nav aria-label="Employee pages" className="flex items-center gap-2">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-2 rounded-md border border-gray-300 text-sm
            disabled:opacity-50 disabled:cursor-not-allowed
            hover:bg-gray-100"
          >
            Previous
          </button>

          <div className="hidden items-center gap-1 sm:flex">
            {visiblePages.map((page) =>
              typeof page === "number" ? (
                <button
                  key={page}
                  onClick={() => onPageChange(page)}
                  aria-current={currentPage === page ? "page" : undefined}
                  className={`rounded-md border px-3 py-2 text-sm ${
                    currentPage === page
                      ? "bg-blue-600 text-white border-blue-600"
                      : "border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  {page}
                </button>
              ) : (
                <span key={page} aria-hidden="true" className="px-1 text-gray-500">
                  ...
                </span>
              )
            )}
          </div>

          <span className="text-sm text-gray-600 sm:hidden">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-2 rounded-md border border-gray-300 text-sm
            disabled:opacity-50 disabled:cursor-not-allowed
            hover:bg-gray-100"
          >
            Next
          </button>
        </nav>
      )}

    </div>
  );
};

export default EmployeePagination;