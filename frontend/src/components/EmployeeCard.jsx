import React from 'react'

const EmployeeCard = () => {
  return (
    <div className="bg-white p-5 rounded-[10px] shadow-sm">

    <h3 className="text-[#172d4d] text-2xl font-bold">
      Kunal Thakur
    </h3>

    <p>Department: IT</p>

    <p>Salary: ₹35,000</p>

    <span className="bg-green-100 text-green-800 px-3 py-[5px] rounded-full text-[13px]">
      Active
    </span>

  </div>
  )
}

export default EmployeeCard