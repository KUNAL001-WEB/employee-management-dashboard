const API_URL = "http://localhost:3001/employees";

// GET API - Fetch all employees
export const getEmployees = async (signal)=>{
    const response = await fetch(API_URL,{signal});
    if(!response.ok){
        throw new Error("Failed to fetch employees")
    }

    return await response.json();
};

//  POST API - Add new employee

export const addEmployeeAPI = async (employee)=>{

    const response = await fetch(API_URL,{

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(employee)
    });

    if(!response.ok){
        throw new Error("Failed to add employee");
    }

    return await response.json();
};

// PATCH API - Update employee

export const updateEmployeeAPI = async (id, employee) =>{
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
    });

    if(!response.ok){
        throw new Error("Failed to update employee");
    }

    return await response.json();
};

// DELETE API - Delete employee

export const deleteEmployeeAPI = async (id)=>{
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });
    if(!response.ok){
        throw new Error("Failed to delete employee");
    }

    return true;
};