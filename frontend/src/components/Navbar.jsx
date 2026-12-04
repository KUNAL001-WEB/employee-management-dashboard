import React from 'react'

const Navbar = () => {
  return (
    <nav className="h-[70px] bg-[#172d4d] text-white flex justify-between items-center px-[30px] max-[480px]:px-[15px]">

    <h2 className="m-0 text-xl font-bold max-[480px]:text-[17px]">
      Employees Manaegement System 
    </h2>

    <div className="flex items-center gap-3">

      <span className="max-[480px]:hidden">
        Welcome, Kunal
      </span>

      <div className="w-[38px] h-[38px] bg-white text-[#172d4d] rounded-full flex justify-center items-center font-bold">
        K
      </div>

    </div>

  </nav>
  );
}

export default Navbar;