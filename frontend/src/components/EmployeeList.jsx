import React from 'react'
import EmployeeCard from './EmployeeCard'

const EmployeeList = ({employees, onVeiw}) => {
    return (
        <section className="mt-[35px]">

        <h2 className="text-[#172d4d] text-xl font-bold mb-5">
          Employee List
          </h2>
  
        <div className="grid grid-cols-3 gap-5 max-[768px]:grid-cols-2 max-[480px]:grid-cols-1">
  
         {employees.map((employee)=>(<EmployeeCard
          key={employee.id}
          employee={employee}
          onView={onVeiw} />
         ))}
  
        </div>
  
      </section>
    )
}

export default EmployeeList