let employees = [];

// Fetch employee data

async function fetchEmployees() {
    try {
        console.log("Employess loading...");

        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Something went wrong")
        };

        const data = await response.json();

        employees = data.map((user) => ({
            id: user.id,
            name: user.name,
            email: user.email,
            department: ["IT", "HR", "Finance", "Marketing"][(user.id - 1) % 4],
            salary: 25000 + (user.id * 3000),
            status: user.id % 2 === 0 ? "Active" : "Inactive"

        }));

        saveEmployees();

        console.log("Employees fetched successfully!");

    } catch (error) {
        console.log("Error:", error.message);
    }

};

// localStorage functions
function saveEmployees() {
    localStorage.setItem("employees", JSON.stringify(employees));
}

function loadEmployees() {
    const storedData = localStorage.getItem("employees");

    if (storedData) {
        try {
            employees = JSON.parse(storedData);
        } catch (error) {
            console.log("Invalid data:", error.message);
            employees = [];
        }
    }

    return employees;
}



// Add employee

function addEmployee(employee) {

    const exists = employees.find((emp) => emp.id === employee.id);

    if (exists) {
        return console.log("Employee already exists");
    };

    employees.push(employee);
    saveEmployees();

    console.log("Employee added successfully!");
}

// Update employee

function updateEmployee(id, updatedDetails) {

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        console.log("Employee not found");
        return;
    }

    Object.assign(employee, updatedDetails);
    saveEmployees();

    console.log("Employee updated successfully");
}

// Delete employee

function deleteEmployee(id) {
    const exists = employees.find((emp) => emp.id === id);

    if (!exists) {
        console.log("Employee not exists");
        return;
    }

    employees = employees.filter(emp => emp.id !== id);
    saveEmployees();

    console.log("Employee deleted successfully!");
}

// Get and display employees

function getEmployees() {
    return employees;
}

function findEmployee(id) {
    return employees.find((employee) => employee.id === id);
}

// Search employees
// Search by name or email.

function searchEmployee(searchValue) {

    const search = searchValue.trim().toLowerCase();

    return employees.filter(emp =>
        emp.name.toLowerCase().includes(search) ||
        emp.email.toLowerCase().includes(search)
    );
}


// Salary calculations using reduce()

function getTotalSalary() {
    return employees.reduce((total, emp) => total += emp.salary, 0);

}

function getAverageSalary() {
    if (employees.length === 0) { return 0; }
    return getTotalSalary() / employees.length;
}

function getHighestSalary() {
    return employees.reduce((highest, emp) =>
        emp.salary > highest.salary ? emp : highest, employees[0] || null
    );
}

// Department-wise operations

function getuniquedepartment() {
    return [...new Set(employees.map((emp) => emp.department))];
}

function getDeptWiseCount() {
    return employees.reduce((result, emp) => {
        result[emp.department] = (result[emp.department] || 0) + 1;
        return result;
    }, {})
}

function getActiveEmployeesSalary() {
    return employees
        .filter((emp) => emp.status === "Active")
        .reduce((total, emp) => total += emp.salary, 0);
}

async function main() {
    const storedEmployees = loadEmployees();

    if (storedEmployees.length === 0) {
        await fetchEmployees();
    }


    // addEmployee({
    //     id: 11,
    //     name: "Sneha Kapoor",
    //     email: "sneha@gmail.com",
    //     department: "HR",
    //     salary: 55000,
    //     status: "Active"
    // });

    // updateEmployee(1, {
    //     salary: 60000,
    //     department: "Finance"
    // });

    // deleteEmployee(2);

    // console.log("Final Employee List:");
    // console.table(employees);

    // console.log("All Employees:", getEmployees());

    // console.log("Employee by ID:", findEmployee(1))

    // console.log("Search:", searchEmployee("Leanne"));
    // console.log("Total salary of employess:",getTotalSalary());
    // console.log("Average salary of employess:",getAverageSalary());
    // console.log("Highest salary:",getHighestSalary());

    console.log("Departments:", getuniquedepartment());

    console.log("Department Counts:", getDeptWiseCount());

    console.log("Active Employees Salary:", getActiveEmployeesSalary());
}

main();

