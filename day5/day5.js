
// DAY 5 - Employee Management Dashboard

// 1. Employee Data

const employees = [
    {
        id: 1,
        name: "Kunal Thakur",
        department: "IT",
        salary: 35000,
        status: "Active"
    },
    {
        id: 2,
        name: "Rahul Sharma",
        department: "IT",
        salary: 30000,
        status: "Active"
    },
    {
        id: 3,
        name: "Amit Kumar",
        department: "Finance",
        salary: 28000,
        status: "Inactive"
    },
    {
        id: 4,
        name: "Neha Singh",
        department: "Marketing",
        salary: 45000,
        status: "Active"
    },
    {
        id: 5,
        name: "Rohit Gupta",
        department: "IT",
        salary: 50000,
        status: "Active"
    },
    {
        id: 6,
        name: "Anjali Sharma",
        department: "HR",
        salary: 32000,
        status: "Inactive"
    },
    {
        id: 7,
        name: "Vikas Yadav",
        department: "Finance",
        salary: 38000,
        status: "Active"
    },
    {
        id: 8,
        name: "Pooja Mehta",
        department: "IT",
        salary: 42000,
        status: "Active"
    },
    {
        id: 9,
        name: "Karan Malhotra",
        department: "Marketing",
        salary: 25000,
        status: "Inactive"
    },
    {
        id: 10,
        name: "Sneha Kapoor",
        department: "HR",
        salary: 55000,
        status: "Active"
    }
];


// 2. Save Employees

function saveEmployees(employees) {
    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );

    console.log("Employees saved successfully");
}


// 3. Get Employees

function getEmployees() {
    const data = localStorage.getItem("employees");

    return data ? JSON.parse(data) : [];
}


// 4. Add Employee

function addEmployee(newEmployee) {
    const employees = getEmployees();

    const updatedEmployees = [
        ...employees,
        newEmployee
    ];

    saveEmployees(updatedEmployees);

    console.log("Employee added successfully");
}


// 5. Update Employee

function updateEmployee(id, updatedData) {
    const employees = getEmployees();

    const updatedEmployees = employees.map(employee =>
        employee.id === id
            ? { ...employee, ...updatedData }
            : employee
    );

    saveEmployees(updatedEmployees);

    console.log("Employee updated successfully");
}


// 6. Delete Employee

function deleteEmployee(id) {
    const employees = getEmployees();

    const updatedEmployees = employees.filter(
        employee => employee.id !== id
    );

    if (updatedEmployees.length === employees.length) {
        console.log("Employee not found");
        return;
    }

    saveEmployees(updatedEmployees);

    console.log("Employee deleted successfully");
}


// 7. Display Employees

function displayEmployees() {
    const employees = getEmployees();

    employees.forEach(employee => {
        const { id, name, department, salary, status } = employee;

        console.log(
            `ID: ${id}, Name: ${name}, Department: ${department}, Salary: ${salary}, Status: ${status}`
        );
    });
}


// 8. Initialize LocalStorage

if (localStorage.getItem("employees") === null) {
    saveEmployees(employees);
}


// Add employee
//addEmployee({
//     id: 11,
//     name: "Sneha Kapoor",
//     department: "HR",
//     salary: 55000,
//     status: "Active"
// });

// displayEmployees();


// updateEmployee(1, { salary: 50000 });

// displayEmployees();


// deleteEmployee(3);

// displayEmployees();


// Add employee
// {
//     id: 3,
//     name: "Amit Kumar",
//     department: "Finance",
//     salary: 28000,
//     status: "Inactive"
// }