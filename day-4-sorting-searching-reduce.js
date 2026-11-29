// day-4-sorting-searching-reduce.js


const employees = [
    { id: 1, name: "Kunal", department: "IT", salary: 30000, status: "Active" },
    { id: 2, name: "Rahul", department: "HR", salary: 25000, status: "Inactive" },
    { id: 3, name: "Aman", department: "IT", salary: 40000, status: "Active" },
    { id: 4, name: "Priya", department: "Finance", salary: 35000, status: "Active" },
    { id: 5, name: "Rohit", department: "HR", salary: 28000, status: "Inactive" },
    { id: 6, name: "Neha", department: "IT", salary: 45000, status: "Active" },
    { id: 7, name: "Ankit", department: "Marketing", salary: 32000, status: "Active" },
    { id: 8, name: "Sneha", department: "Finance", salary: 38000, status: "Inactive" },
    { id: 9, name: "Vikas", department: "Marketing", salary: 27000, status: "Active" },
    { id: 10, name: "Pooja", department: "HR", salary: 33000, status: "Active" }
];

// // 1. Sort employees by name

// const sortedByName = [...employees].sort((a,b)=>{
//     return a.name.localeCompare(b.name);
// });

// console.log("SORTED BY NAME:",sortedByName);

// 2. Sort employees by salary (ascending)

// const sortBySalary = [...employees].sort((a,b)=>{
//     return a.salary-b.salary;
// });
// console.log("Sort By Salary:",sortBySalary);

// 3. Sort employees by salary (descending)
// const highestSalary = [...employees].sort((a, b) =>
//     b.salary - a.salary
// );

// console.log("Highest Salary First:", highestSalary);

// 4. Search employee by name

// const searchName = "Ankit";
// const foundName = employees.find((employee)=>{
//     return employee.name.toLowerCase()===searchName.toLowerCase();
// });

// console.log("Search by name:", foundName);

// Search employee by partial names using Include

// const searchName = "Ank";
// const foundName = employees.filter((employee)=>{
//     return employee.name.toLowerCase().includes(searchName.toLowerCase());
// });

// console.log("Search by partial name:", foundName);

// 5. Filter employees by salary range

// const minSalary =30000;
// const maxSalary =40000;

// const salaryRange = employees.filter((employee)=>{
//     return employee.salary>=minSalary
//     &&
//     employee.salary<=maxSalary
// });

// console.log("employees by salary range:", salaryRange);

// 6. Calculate total salary

// const totalSalary = employees.reduce((total,employee)=>{
//     return total+=employee.salary
// },0);

// console.log("Total Salary", totalSalary);

// 7. Calculate average salary

// const totalSalary = employees.reduce((total,employee)=>{
//     return total+=employee.salary
// },0);

// const averageSalary = totalSalary/employees.length
// console.log("Average Salary", averageSalary);


// 8. Calculate active employees

const activeCount = employees.reduce((count, employee) => {
    return employee.status === "Active" ? count + 1 : count;
}, 0);

console.log("Active Count", activeCount);


// 9. Get unique departments

const departments = employees.map((employee) => {
    return employee.department;
});

const uniqueDepartments = [...new Set(departments)];

console.log("Unique Departments", uniqueDepartments);

// 10. Department-wise salary

const deptWiseSalary = employees.reduce((result, employee) => {
    if (!result[employee.department]) {
        result[employee.department] = 0;
    }
    result[employee.department] += employee.salary;
    return result
}, {});

console.log("Department-wise salary:", deptWiseSalary);

// Calculate the total salary of active employees only.

const totalActiveSalary = employees.reduce((total, employee) => {
    if (employee.status === "Active") {
        return total += employee.salary
    }
    return total;
}, 0);

console.log("Total Active Salary:", totalActiveSalary);

//  Sort employees by department alphabetically.

const sortedByDepartment = [...employees].sort((a,b)=>{
    return a.department.localeCompare(b.department)
});

console.log("Employees Sorted By Department:", sortedByDepartment);