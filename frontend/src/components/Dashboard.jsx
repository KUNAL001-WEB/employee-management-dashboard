import { useState } from "react";

import Button from "./ui/Button";
import Modal from "./ui/Modal";
import Loader from "./ui/Loader";
import ErrorState from "./ui/ErrorState";

import EmployeeList from "./EmployeeList";
import EmployeeForm from "./EmployeeForm";
import EmployeeFilters from "./EmployeeFilters";
import EmployeeStats from "./EmployeeStats";
import EmployeePagination from "./EmployeePagination";
import { useDispatch, useSelector } from "react-redux";
import useEmployeeData from "../hooks/useEmployeeData";
import useEmployeeFilters from "../hooks/useEmployeeFilters";
import NotificationCenter from "./NotificationCenter";
import { clearNotifications } from "../features/notifications/notificationSlice";


const Dashboard = () => {


    const dispatch = useDispatch();
    const { profile, preferences } = useSelector((state) => state.profile);
    const notifications = useSelector((state) => state.notifications.items);

    const displayName = profile?.name?.trim() || "there";

    // Redux Data
    const {
        employees,
        loading,
        error,
        loadError,
        retryEmployees,
        handleAddEmployee,
        handleUpdateEmployee,
        handleDeleteEmployee,
        handleViewEmployee
    } = useEmployeeData();


    // Search, Filter, Sort and Pagination
    const filters = useEmployeeFilters(employees);


    // Modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState(null);


    return (

        <div className="min-w-0">

            {/* Header */}
            <div className="flex justify-between items-center flex-wrap gap-4">

                <div>
                    <h1 className="text-[#172d4d] text-3xl font-bold">
                        Dashboard Overview
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Welcome back, {displayName}! Manage your employees from one place.
                    </p>
                </div>

                <div className="relative ml-auto flex shrink-0 items-center gap-3">
                    {preferences.dashboardNotifications && (
                        <NotificationCenter
                            notifications={notifications}
                            onClear={() => dispatch(clearNotifications())}
                        />
                    )}
                    <Button onClick={() => setIsModalOpen(true)}>
                        + Add Employee
                    </Button>
                </div>

            </div>

            {/* Statistics */}
            <EmployeeStats
                employees={employees}
                loading={loading}
            />


            {/* Loading */}
            {loading && <Loader message="Loading employees..." />}


            {/* Error */}
            {loadError && (
                <ErrorState onRetry={retryEmployees} />
            )}

            {error && !loadError && (
                <p className="bg-red-100 text-red-600 p-3 rounded-lg my-5">
                    {error}
                </p>
            )}


            {!loading && !error && (

                <EmployeeFilters
                    search={filters.search}
                    setSearch={filters.setSearch}
                    department={filters.department}
                    setDepartment={filters.setDepartment}
                    status={filters.status}
                    setStatus={filters.setStatus}
                    departments={filters.departments}
                />

            )}


            {/* Sorting */}
            {!loading && !error && !loadError && (

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 my-5">

                    <h2 className="text-xl font-bold text-[#172d4d]">
                        Employee List
                    </h2>

                    <select
                        value={filters.sortBy}
                        onChange={(e) => filters.setSortBy(e.target.value)}
                        className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    >
                        <option value="name-asc">Name (A-Z)</option>
                        <option value="name-desc">Name (Z-A)</option>
                        <option value="department-asc">Department (A-Z)</option>
                        <option value="department-desc">Department (Z-A)</option>
                        <option value="salary-asc">Salary (Low to High)</option>
                        <option value="salary-desc">Salary (High to Low)</option>
                    </select>

                </div>

            )}


            {/* Employee List */}
            {!loading && !error && !loadError && (

                <EmployeeList
                    employees={filters.paginatedEmployees}
                    onView={handleViewEmployee}
                    onDelete={handleDeleteEmployee}
                    onEdit={setEditingEmployee}
                    showTitle={false}
                />

            )}


            {/* Pagination */}
            {!loading && !error && !loadError && (

                <EmployeePagination
                    totalPages={filters.totalPages}
                    currentPage={filters.currentPage}
                    onPageChange={filters.setCurrentPage}
                    startIndex={filters.startIndex}
                    endIndex={filters.endIndex}
                    totalEmployees={filters.sortedEmployees.length}
                />

            )}


            {/* Add/Edit Modal */}
            <Modal
                isOpen={isModalOpen || !!editingEmployee}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingEmployee(null);
                }}
                title={editingEmployee ? "Edit Employee" : "Add Employee"}
            >

                <EmployeeForm
                    onAddEmployee={async (employee) => {
                        const success = await handleAddEmployee(employee);

                        if (success) setIsModalOpen(false);

                        return success;
                    }}
                    onUpdateEmployee={async (employee) => {
                        const success = await handleUpdateEmployee(employee);

                        if (success) setEditingEmployee(null);

                        return success;
                    }}
                    employeeToEdit={editingEmployee}
                    onClose={() => {
                        setIsModalOpen(false);
                        setEditingEmployee(null);
                    }}
                />

            </Modal>

        </div>

    );

};

export default Dashboard;