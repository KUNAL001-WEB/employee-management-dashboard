import React from 'react'

const Sidebar = () => {
    return (
        <aside className="w-[230px] shrink-0 bg-white py-[25px] px-5 max-[768px]:w-[160px] max-[768px]:py-[15px] max-[768px]:px-[10px] max-[480px]:w-full">

      <h3 className='font-bold text-xl'>Menu</h3>

      <nav>
        <ul className="list-none p-0 max-[480px]:flex max-[480px]:flex-wrap max-[480px]:gap-[5px]">

          <li className="p-[14px_10px] mb-2 rounded-md cursor-pointer hover:bg-[#e8f1ff] hover:text-blue-600 max-[480px]:m-0 max-[480px]:p-2">
            Dashboard
          </li>

          <li className="p-[14px_10px] mb-2 rounded-md cursor-pointer hover:bg-[#e8f1ff] hover:text-blue-600 max-[480px]:m-0 max-[480px]:p-2">
            Employees
          </li>

          <li className="p-[14px_10px] mb-2 rounded-md cursor-pointer hover:bg-[#e8f1ff] hover:text-blue-600 max-[480px]:m-0 max-[480px]:p-2">
            Add Employee
          </li>

          <li className="p-[14px_10px] mb-2 rounded-md cursor-pointer hover:bg-[#e8f1ff] hover:text-blue-600 max-[480px]:m-0 max-[480px]:p-2">
            Settings
          </li>

        </ul>
      </nav>

    </aside>
    )
}

export default Sidebar