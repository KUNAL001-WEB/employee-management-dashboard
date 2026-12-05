import React from 'react'

const EmployeeCard = ({employee, onView}) => {
  return (
    <div className="bg-white p-5 rounded-[10px] shadow-sm">

    <h3 className="text-[#172d4d] text-2xl font-bold mb-5">
      {employee.name}
    </h3>

    <p className='text-gray-500 text-sm mb-2'>Employee ID: {employee.id}</p>

    <p className='mb-2'>Department: {employee.department}</p>

    <p className='mb-3'>Salary: ₹{employee.salary.toLocaleString("en-IN")}</p>

    <span className={`px-3 py-[5px] rounded-full text-[13px] ${
      employee.status ==="Active"
      ? "bg-green-100 text-green-800"
      : "bg-red-100 text-red-800"
    }`}>
      {employee.status}
    </span>

    <button
    onClick={()=> onView(employee)}
    className='block mt-4 w-full bg-[#2563eb] text-white py-2 rounded-lg hover:bg-blue-700'
    >
      View Details
    </button>

  </div>
  )
}

export default EmployeeCard