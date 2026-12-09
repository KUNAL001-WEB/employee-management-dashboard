
import React, { createContext, useContext } from 'react'


export const EmployeeContext = createContext(null)

// Create Custom Hook
export const useEmployees = () => {
  const context = useContext(EmployeeContext)

  if (!context) {
    throw new Error(
      "useEmployees must be used inside EmployeeContext.Provider"
    )
  }

  return context
}
