import React from 'react'
import EmployeeList from './EmployeeList'
import employees from '../data/employees'

const Dashboard = () => {

  const handleViewEmployee = (employee) => {
    alert(
      `Employee ID: ${employee.id}\n` +
      `Name: ${employee.name}\n` +
      `Department: ${employee.department}\n` +
      `Salary: ₹${employee.salary.toLocaleString("en-IN")}\n` +
      `Status: ${employee.status}`
    )
  }

  const totalEmployees = employees.length;

  const avtiveEmployee = employees.filter((employee)=>employee.status === "Active").length

  const inactiveEmployees = employees.filter((employee)=>employee.status === "Inactive").length

  return (
    <main className="flex-1 min-w-0 p-[30px] max-[768px]:p-5">

      <h1 className="mt-0 text-[#172d4d] font-bold text-3xl">
        Dashboard Overview
      </h1>

      <p>Welcome to Employee Management System</p>

      <div className="grid grid-cols-3 gap-5 my-[25px] max-[768px]:grid-cols-1">

        <div className="bg-white p-[22px] rounded-[10px] shadow-sm">
          <h2 className="text-blue-600 m-0 mb-[10px] font-bold text-xl">{totalEmployees}</h2>
          <p>Total Employees</p>
        </div>

        <div className="bg-white p-[22px] rounded-[10px] shadow-sm">
          <h2 className="text-blue-600 m-0 mb-[10px] font-bold text-xl">{avtiveEmployee}</h2>
          <p>Active Employees</p>
        </div>

        <div className="bg-white p-[22px] rounded-[10px] shadow-sm">
          <h2 className="text-blue-600 m-0 mb-[10px] font-bold text-xl">{inactiveEmployees}</h2>
          <p>Inactive Employees</p>
        </div>

      </div>

      <EmployeeList
      employees={employees}
      onVeiw={handleViewEmployee}
      
      />

    </main>
  )
}

export default Dashboard