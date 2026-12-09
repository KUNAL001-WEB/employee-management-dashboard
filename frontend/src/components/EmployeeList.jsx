
import React from 'react'
import EmployeeCard from './EmployeeCard'
import { useEmployees } from '../context/EmployeeContext'

const EmployeeList = () => {

  // Get data and functions from Context API
  const {
    employees,
    handleViewEmployee,
    handleDeleteEmployee
  } = useEmployees()

  return (
    <section className="mt-[35px]">

      <h2 className="text-[#172d4d] text-xl font-bold mb-5">
        Employee List
      </h2>

      {employees.length === 0 ? (

        <div className="bg-white text-center rounded-[10px] shadow-sm p-10">
          <h3 className="text-[#172d4d] font-bold text-xl">
            No Employees Found
          </h3>

          <p className="text-gray-500 m-2">
            There are currently no employees to display.
          </p>

        </div>

      ) : (

        <div className="grid grid-cols-3 gap-5 max-[768px]:grid-cols-2 max-[480px]:grid-cols-1">

          {employees.map((employee) => (

            <EmployeeCard
              key={employee.id}
              employee={employee}
              onView={handleViewEmployee}
              onDelete={handleDeleteEmployee}
            />

          ))}

        </div>
      )}

    </section>
  )
}

export default EmployeeList
