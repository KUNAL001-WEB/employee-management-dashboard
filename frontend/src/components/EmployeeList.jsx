import React from 'react'
import EmployeeCard from './EmployeeCard'

const EmployeeList = () => {
    return (
        <section className="mt-[35px]">

        <h2>Employee List</h2>
  
        <div className="grid grid-cols-3 gap-5 max-[768px]:grid-cols-2 max-[480px]:grid-cols-1">
  
          <EmployeeCard />
          <EmployeeCard />
          <EmployeeCard />
  
        </div>
  
      </section>
    )
}

export default EmployeeList