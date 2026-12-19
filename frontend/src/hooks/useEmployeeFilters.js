import { useState, useEffect, useMemo } from "react";

const useEmployeeFilters = (employees) => {

    const [search, setSearch] = useState("");
    const [debounceSearch, setDebounceSearch] = useState("");

    const [department, setDepartment] = useState("All");
    const [status, setStatus] = useState("All");

    const [sortBy, setSortBy] = useState("name-asc");
    const [currentPage, setCurrentPage] = useState(1);

    const employeePerPage = 5;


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

    }, [sortedEmployees, startIndex]);


    // Reset Page
    useEffect(() => {

        setCurrentPage(1);

    }, [debounceSearch, department, status, sortBy]);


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
        endIndex: startIndex + employeePerPage
    };

};

export default useEmployeeFilters;