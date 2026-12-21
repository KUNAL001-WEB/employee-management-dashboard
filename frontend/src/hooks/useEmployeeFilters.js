import { useState, useEffect, useMemo } from "react";
import { useSelector } from "react-redux";

const useEmployeeFilters = (employees) => {

// Get preferences from Redux
const defaultSort = useSelector(
    (state) => state.profile.preferences.defaultSort
);

const employeePerPage = useSelector(
    (state) => Number(state.profile.preferences.employeesPerPage) || 5
);

// Search states
const [search, setSearch] = useState("");
const [debounceSearch, setDebounceSearch] = useState("");

// Filter states
const [department, setDepartment] = useState("All");
const [status, setStatus] = useState("All");

// Sorting state
const [sortBy, setSortBy] = useState(defaultSort || "name-asc");

// Pagination state
const [currentPage, setCurrentPage] = useState(1);


// Update sorting when Redux preference changes
useEffect(() => {

    setSortBy(defaultSort || "name-asc");

}, [defaultSort]);


// Debouncing
useEffect(() => {

    const timer = setTimeout(() => {
        setDebounceSearch(search);
    }, 300);

    return () => clearTimeout(timer);

}, [search]);


// Departments
const departments = useMemo(() => {

    return [
        ...new Set(employees.map(emp => emp.department))
    ];

}, [employees]);


// Search and Filters
const filteredEmployees = useMemo(() => {

    return employees.filter((employee) => {

        const value = debounceSearch.trim().toLowerCase();

        const matchesSearch =
            (employee.name || "").toLowerCase().includes(value) ||
            (employee.email || "").toLowerCase().includes(value);

        const matchesDepartment =
            department === "All" ||
            employee.department === department;

        const matchesStatus =
            status === "All" ||
            employee.status === status;

        return matchesSearch && matchesDepartment && matchesStatus;

    });

}, [employees, debounceSearch, department, status]);


// Sorting
const sortedEmployees = useMemo(() => {

    const sorted = [...filteredEmployees];

    switch (sortBy) {

        case "name-asc":
            return sorted.sort((a, b) => a.name.localeCompare(b.name));

        case "name-desc":
            return sorted.sort((a, b) => b.name.localeCompare(a.name));

        case "department-asc":
            return sorted.sort((a, b) => a.department.localeCompare(b.department));

        case "department-desc":
            return sorted.sort((a, b) => b.department.localeCompare(a.department));

        case "salary-asc":
            return sorted.sort((a, b) => a.salary - b.salary);

        case "salary-desc":
            return sorted.sort((a, b) => b.salary - a.salary);

        default:
            return sorted;
    }

}, [filteredEmployees, sortBy]);


// Pagination
const totalPages = Math.ceil(
    sortedEmployees.length / employeePerPage
);

const startIndex = (currentPage - 1) * employeePerPage;

const paginatedEmployees = useMemo(() => {

    return sortedEmployees.slice(
        startIndex,
        startIndex + employeePerPage
    );

}, [sortedEmployees, startIndex, employeePerPage]);


// Reset Page
useEffect(() => {

    setCurrentPage(1);

}, [debounceSearch, department, status, sortBy, employeePerPage]);


// Employee Deletion Page Correction
useEffect(() => {

    if (totalPages === 0 && currentPage !== 1) {
        setCurrentPage(1);
    }

    else if (currentPage > totalPages && totalPages > 0) {
        setCurrentPage(totalPages);
    }

}, [currentPage, totalPages]);


return {
    search,
    setSearch,
    department,
    setDepartment,
    status,
    setStatus,
    sortBy,
    setSortBy,
    currentPage,
    setCurrentPage,
    departments,
    filteredEmployees,
    sortedEmployees,
    paginatedEmployees,
    totalPages,
    startIndex,
    endIndex: Math.min(startIndex + employeePerPage, sortedEmployees.length)
};

};

export default useEmployeeFilters;