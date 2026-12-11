const API_URL = "http://localhost:3001/employees";

// GET API
export const getEmployees = async (signal)=>{
    const response = await fetch(API_URL,{signal});
    if(!response.ok){
        throw new Error("Failed to fetch employees")
    }

    return await response.json();
};

// POST API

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