import{configureStore} from "@reduxjs/toolkit";
import employeeReducer from "../features/employees/EmployeeSlice"


export const Store = configureStore({
    reducer: {
        employees: employeeReducer
    },
});