import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'



const App = () => {
  return (
    <div className="min-h-screen bg-[#f4f6fa]">

      <Navbar />

      <div className="flex min-h-[calc(100vh-70px)] max-[480px]:flex-col">

        <Sidebar />

        <Dashboard />


      </div>

    </div>
  )
}

export default App