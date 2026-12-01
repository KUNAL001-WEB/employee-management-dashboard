const fetchBtn = document.getElementById("fetchbtn");
const statusMessage = document.getElementById("status");
const employeeList = document.getElementById("employeelist");

 async function fetchEmployees(){
    try {
         // Show loading message
         statusMessage.textContent = "Loading employees";
         employeeList.innerHTML = "";

        // Send API request
        const response = await fetch(
            "https://dummyjson.com/users?limit=10"
        );

        // Check HTTP response
        if(!response.ok){
              throw new Error("Failed to fetch employees")
        }

         // Convert response into JSON
         const data = await response.json()

          // Get employee records
          const employees = data.users.map((user)=>({
            ID: user.id,
            Name: `${user.firstName} ${user.lastName}`,
            Email: user.email,
            Department: user.company?.department||"Not Assigned",
            Salary: 0,
            Status: "Active"
          }))

                // Display employees
                displayEmployees(employees);

                statusMessage.textContent = `Successfully loaded ${employees.length} employees`
                console.log("employees",employees);
    } catch (error) {
        "Error loading employees: " + error.message;

        console.log("Error:",error);
    }
}

function displayEmployees(employees){
    employeeList.innerHTML ="";
    if(employees.length===0){
        employeeList.textContent = "No employees found"
        return
    }

    employees.forEach(employee => {

        const card = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = employee.Name;

        const email = document.createElement("p");
        email.textContent = "Email: "+ employee.Email;

        const department = document.createElement("p");
        department.textContent = "Department: "+ employee.Department;

        const status = document.createElement("p");
        status.textContent = "Status: "+ employee.Status;

        card.append(
            heading,
            email,
            department,
            status
        );

        employeeList.appendChild(card);
        
    });
}

fetchBtn.addEventListener("click", fetchEmployees);