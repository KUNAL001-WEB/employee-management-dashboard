import { useEffect, useCallback } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
    fetchEmployees,
    addEmployeeAsync,
    updateEmployeeAsync,
    deleteEmployeeAsync
} from "../features/employees/EmployeeSlice";

const useEmployeeData = () => {

    const dispatch = useDispatch();

    const {
        employees,
        loading,
        error,
        loadError
    } = useSelector((state) => state.employees);


    // Fetch Employees
    useEffect(() => {

        if (employees.length === 0 && !loading && !loadError) {
            dispatch(fetchEmployees());
        }

    }, [dispatch, employees.length, loading, loadError]);


    // Retry API
    const retryEmployees = useCallback(() => {
        dispatch(fetchEmployees());
    }, [dispatch]);


    // Add Employee
    const handleAddEmployee = useCallback(async (employee) => {

        try {

            await dispatch(addEmployeeAsync(employee)).unwrap();

            return true;

        } catch (error) {

            console.error(error);
            return false;

        }

    }, [dispatch]);


    // Update Employee
    const handleUpdateEmployee = useCallback(async (employee) => {

        try {

            await dispatch(updateEmployeeAsync(employee)).unwrap();

            return true;

        } catch (error) {

            console.error(error);
            return false;

        }

    }, [dispatch]);


    // Delete Employee
    const handleDeleteEmployee = useCallback(async (id) => {

        if (!window.confirm("Are you sure you want to delete this employee?")) {
            return false;
        }

        try {

            await dispatch(deleteEmployeeAsync(id)).unwrap();

            return true;

        } catch (error) {

            console.error(error);
            return false;

        }

    }, [dispatch]);


    // View Employee
    const handleViewEmployee = useCallback((employee) => {

        alert(
            `Employee ID: ${employee.id}\n` +
            `Name: ${employee.name}\n` +
            `Email: ${employee.email || "Not Available"}\n` +
            `Department: ${employee.department}\n` +
            `Salary: ₹${employee.salary.toLocaleString("en-IN")}\n` +
            `Status: ${employee.status}`
        );

    }, []);


    return {
        employees,
        loading,
        error,
        loadError,
        retryEmployees,
        handleAddEmployee,
        handleUpdateEmployee,
        handleDeleteEmployee,
        handleViewEmployee
    };

};

export default useEmployeeData;