
import React, { useState } from 'react'
import EmployeeList from './EmployeeList'
import EmployeeForm from './EmployeeForm'
import initialEmployees from '../data/employees'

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

  // Employee aur modal states
  const [employees, setEmployees] = useState(initialEmployees)
  const [isModalOpen, setIsModalOpen] = useState(false)

  
  const totalEmployees = employees.length

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length

  const inactiveEmployees = employees.filter(
    (employee) => employee.status === "Inactive"
  ).length

  // Add employee
  const handleAddEmployee = (newEmployee) => {
    setEmployees((prevEmployees) => [
      ...prevEmployees,
      {
        ...newEmployee,
        id: Date.now()
      }
    ])

    setIsModalOpen(false)
  }

  // Delete employee
  const handleDeleteEmployee = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    )

    if (confirmDelete) {
      setEmployees((prevEmployees) =>
        prevEmployees.filter((employee) => employee.id !== id)
      )
    }
  }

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

  
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 my-[25px]">

        <div className="bg-white p-[22px] rounded-[10px] shadow-sm">
          <h2 className="text-blue-600 m-0 mb-[10px] font-bold text-xl">
            {totalEmployees}
          </h2>
          <p>Total Employees</p>
        </div>

        <div className="bg-white p-[22px] rounded-[10px] shadow-sm">
          <h2 className="text-blue-600 m-0 mb-[10px] font-bold text-xl">
            {activeEmployees}
          </h2>
          <p>Active Employees</p>
        </div>

        <div className="bg-white p-[22px] rounded-[10px] shadow-sm">
          <h2 className="text-blue-600 m-0 mb-[10px] font-bold text-xl">
            {inactiveEmployees}
          </h2>
          <p>Inactive Employees</p>
        </div>

      </div>

      {/* Employee List */}
      <EmployeeList
        employees={employees}
        onView={handleViewEmployee}
        onDelete={handleDeleteEmployee}
      />

      {/* Employee Modal */}
      {isModalOpen && (
        <EmployeeForm
          onAddEmployee={handleAddEmployee}
          onClose={() => setIsModalOpen(false)}
        />
      )}

    </main>
  )
}

export default Dashboard
