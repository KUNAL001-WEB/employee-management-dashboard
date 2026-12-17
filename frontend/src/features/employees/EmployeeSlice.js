import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    employees: [],
    loading: false,
    error: null,
};

const employeeSlice = createSlice({

    name: "employees",
    initialState,
    reducers: {

        // Store employees
        setEmployees: (state, action)=>{
            state.employees = action.payload;
        },

        // Add employee
        addEmployee: (state, action)=>{
            state.employees.push(action.payload)
        },

        // Update employee
        updateEmployee: (state, action)=>{

            const index = state.employees.findIndex(
                (emp)=> String(emp.id) === String(action.payload.id)
            );

            if(index !== -1){
                state.employees[index] = action.payload;

            }
        },

        // Delete employee
        deleteEmployee:(state, action)=>{

            state.employees = state.employees.filter((emp)=> String(emp.id)!== String(action.payload));
        },

        // Loading state
        setLoading: (state, action)=>{
            state.loading = action.payload;
        },

        // Error state
        setError: (state, action)=>{
            state.error = action.payload;
        },
    },
});

export const {
    setEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    setLoading,
    setError,
} = employeeSlice.actions;

export default employeeSlice.reducer;