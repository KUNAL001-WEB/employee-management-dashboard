
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState
} from 'react'

import EmployeeList from './EmployeeList'
import EmployeeForm from './EmployeeForm'
import initialEmployees from '../data/employees'

import { EmployeeContext } from '../context/EmployeeContext'

const Dashboard = () => {

  // Employee, modal, loading and error states
  const [employees, setEmployees] = useState(initialEmployees)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")


  // View Employee
  const handleViewEmployee = useCallback((employee) => {
    alert(
      `Employee ID: ${employee.id}\n` +
      `Name: ${employee.name}\n` +
      `Department: ${employee.department}\n` +
      `Salary: ₹${employee.salary.toLocaleString("en-IN")}\n` +
      `Status: ${employee.status}`
    )
  }, [])


  // Employee Statistics using useMemo
  const employeeStats = useMemo(() => {

    const totalEmployees = employees.length

    const activeEmployees = employees.filter(
      (employee) => employee.status === "Active"
    ).length

    const inactiveEmployees = employees.filter(
      (employee) => employee.status === "Inactive"
    ).length

    return {
      totalEmployees,
      activeEmployees,
      inactiveEmployees
    }

  }, [employees])


  // Add Employee
  const handleAddEmployee = useCallback((newEmployee) => {

    setEmployees((prevEmployees) => [
      ...prevEmployees,
      {
        ...newEmployee,
        id: Date.now()
      }
    ])

    setIsModalOpen(false)

  }, [])


  // Delete Employee
  const handleDeleteEmployee = useCallback((id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    )

    if (confirmDelete) {
      setEmployees((prevEmployees) =>
        prevEmployees.filter((employee) => employee.id !== id)
      )
    }

  }, [])


  // Fetch Employees API
  useEffect(() => {

    const controller = new AbortController()

    const fetchEmployees = async () => {

      try {
        setLoading(true)
        setError("")

        const response = await fetch(
          "https://dummyjson.com/users?limit=10",
          {
            signal: controller.signal
          }
        )

        if (!response.ok) {
          throw new Error("Something went wrong")
        }

        const data = await response.json()

        const formattedEmployees = data.users.map((user) => ({
          id: user.id,
          name: `${user.firstName} ${user.lastName}`,
          email: user.email,
          department: user.company?.department || "General",
          salary: Math.floor(Math.random() * 50000) + 20000,
          status: user.id % 2 === 0 ? "Active" : "Inactive"
        }))

        setEmployees(formattedEmployees)

      } catch (error) {

        if (error.name !== "AbortError") {
          setError(error.message)
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false)
        }

      }
    }

    fetchEmployees()

    return () => {
      controller.abort()
    }

  }, [])


  // Context API Value
  const employeeContextValue = useMemo(() => ({
    employees,
    handleViewEmployee,
    handleDeleteEmployee
  }), [
    employees,
    handleViewEmployee,
    handleDeleteEmployee
  ])


  return (

    <EmployeeContext.Provider value={employeeContextValue}>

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
            <p className="text-gray-600 font-medium">
              Loading employees...
            </p>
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

    </EmployeeContext.Provider>

  )
}

export default Dashboard
