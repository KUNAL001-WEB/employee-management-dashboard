import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
    addEmployeeAPI,
    deleteEmployeeAPI,
    getEmployees,
    updateEmployeeAPI
} from "../../services/employeeService";


// Async API operation

export const fetchEmployees = createAsyncThunk(
    "employees/fetchemployees",
    async (_, { rejectWithValue }) => {
        try {
            return await getEmployees();
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const addEmployeeAsync = createAsyncThunk(
    "employees/addEmployeeAsync",
    async (employee, { rejectWithValue }) => {
        try {
            return await addEmployeeAPI(employee);
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const updateEmployeeAsync = createAsyncThunk(
    "employees/updateEmployeeAsync",
    async (employee, { rejectWithValue }) => {
        try {
            return await updateEmployeeAPI(employee.id, employee);
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const deleteEmployeeAsync = createAsyncThunk(
    "employees/deleteEmployeeAsync",
    async (id, { rejectWithValue }) => {
        try {
            await deleteEmployeeAPI(id);
            return id;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const initialState = {
    employees: [],
    loading: false,
    error: null,
    loadError: null,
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

    extraReducers: (builder) =>{

        // API request started
        builder.addCase(fetchEmployees.pending, (state)=>{
            state.loading = true;
            state.error = null;
            state.loadError = null;
        });

        //API request successful
        builder.addCase(fetchEmployees.fulfilled,(state, action)=>{
            state.loading = false;
            state.employees = action.payload;
        });

        //API request failed
        builder.addCase(fetchEmployees.rejected, (state, action)=>{
            state.loading = false;
            state.loadError = action.payload || action.error.message;
            state.error = state.loadError;
        });

        builder.addCase(addEmployeeAsync.fulfilled, (state, action)=>{
            state.employees.push(action.payload);
            state.error = null;
        });

        builder.addCase(addEmployeeAsync.rejected, (state, action)=>{
            state.error = action.payload || action.error.message;
        });

        builder.addCase(updateEmployeeAsync.fulfilled, (state, action)=>{
            const index = state.employees.findIndex(
                (employee)=> String(employee.id) === String(action.payload.id)
            );
            if (index !== -1) {
                state.employees[index] = action.payload;
            }
            state.error = null;
        });

        builder.addCase(updateEmployeeAsync.rejected, (state, action)=>{
            state.error = action.payload || action.error.message;
        });

        builder.addCase(deleteEmployeeAsync.fulfilled, (state, action)=>{
            state.employees = state.employees.filter(
                (employee)=> String(employee.id) !== String(action.payload)
            );
            state.error = null;
        });

        builder.addCase(deleteEmployeeAsync.rejected, (state, action)=>{
            state.error = action.payload || action.error.message;
        });
    }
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