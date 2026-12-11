
import React, {
  useCallback,
  useMemo,
  useState
} from "react";

import EmployeeList from "./EmployeeList";
import EmployeeForm from "./EmployeeForm";
import { useEmployees } from "../context/EmployeeContext";

const Dashboard = () => {

  const {
    employees,
    loading,
    error,
    addEmployee,
    handleViewEmployee,
    handleDeleteEmployee
  } = useEmployees();

  const [isModalOpen, setIsModalOpen] = useState(false);

  // Employee Statistics
  const employeeStats = useMemo(() => {

    const totalEmployees = employees.length;

    const activeEmployees = employees.filter(
      (employee) => employee.status === "Active"
    ).length;

    const inactiveEmployees = employees.filter(
      (employee) => employee.status === "Inactive"
    ).length;

    return {
      totalEmployees,
      activeEmployees,
      inactiveEmployees
    };

  }, [employees]);

  // Add Employee
  const handleAddEmployee = useCallback(async(employee) => {
    const success = await addEmployee(employee);

    if(success){
      setIsModalOpen(false);
    }

    return success;
    
  }, [addEmployee]);

  return (

    <main className="flex-1 min-w-0 p-[30px] max-[768px]:p-5">

      <h1 className="mt-0 text-[#172d4d] font-bold text-3xl">
        Dashboard Overview
      </h1>

      <p className="mt-4">
        Welcome to Employee Management System
      </p>

      <button
        onClick={() => setIsModalOpen(true)}
        className="bg-[#2563eb] text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 mt-4"
      >
        Add Employee
      </button>

      {/* Employee Summary Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 my-[25px]">

        <div className="bg-white p-[22px] rounded-[10px] shadow-sm">
          <h2 className="text-blue-600 m-0 mb-[10px] font-bold text-xl">
            {employeeStats.totalEmployees}
          </h2>
          <p>Total Employees</p>
        </div>

        <div className="bg-white p-[22px] rounded-[10px] shadow-sm">
          <h2 className="text-blue-600 m-0 mb-[10px] font-bold text-xl">
            {employeeStats.activeEmployees}
          </h2>
          <p>Active Employees</p>
        </div>

        <div className="bg-white p-[22px] rounded-[10px] shadow-sm">
          <h2 className="text-blue-600 m-0 mb-[10px] font-bold text-xl">
            {employeeStats.inactiveEmployees}
          </h2>
          <p>Inactive Employees</p>
        </div>

      </div>

      {/* Employee List */}

      {loading ? (

        <div className="bg-white p-8 rounded-xl shadow-sm text-center mt-8">
          Loading employees...
        </div>

      ) : (

        <>
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg mt-6">
              {error}
            </div>
          )}

          <EmployeeList />
        </>

      )}

      {/* Employee Modal */}

      {isModalOpen && (
        <EmployeeForm
          onAddEmployee={handleAddEmployee}
          onClose={() => setIsModalOpen(false)}
        />
      )}

    </main>
  );
};

export default Dashboard;
