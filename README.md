# Employee Management Dashboard

A responsive Employee Management Dashboard developed using React.js, Vite, Tailwind CSS and Redux Toolkit.

This project is designed to manage employee records through a centralized dashboard with CRUD operations, API integration, search, filtering, sorting and pagination.

## 🚀 Features

### Dashboard
- Dashboard overview.
- Total employees count.
- Active employees count.
- Inactive employees count.

### Employee Management
- View employee records.
- Add new employees.
- View employee details.
- Edit employee information.
- Delete employee records.
- Form validation.

### Search and Filtering
- Search employees by name and email.
- Filter by department.
- Filter by employment status.
- Debounced search.

### Sorting and Pagination
- Sort employees by name.
- Sort employees by department.
- Sort employees by salary.
- Paginate employee records.
- Combine search, filters, sorting and pagination.

### Additional Features
- Redux Toolkit for state management.
- REST API integration using JSON Server.
- Loading and error states.
- Reusable React components.
- React performance optimization.
- Lazy loading and Suspense.
- Responsive UI using Tailwind CSS.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure |
| JavaScript (ES6+) | Programming |
| React.js | Frontend development |
| Vite | Development environment |
| Tailwind CSS | Styling |
| Redux Toolkit | State management |
| React Router DOM | Routing |
| REST API | Data communication |
| JSON Server | Mock backend API |
| Git & GitHub | Version control |

## 📁 Project Structure

```text
employee-management-dashboard/
│
├── day1/
├── day2/
├── day3/
├── day4/
├── day5/
├── day6/
├── day7/
│
├── frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── app/
│   │   │   └── store.js
│   │   │
│   │   ├── features/
│   │   │   └── employees/
│   │   │       └── employeeSlice.js
│   │   │
│   │   ├── hooks/
│   │   │   ├── useEmployeeData.js
│   │   │   └── useEmployeeFilters.js
│   │   │
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EmployeeList.jsx
│   │   │   ├── EmployeeCard.jsx
│   │   │   ├── EmployeeForm.jsx
│   │   │   ├── EmployeeFilters.jsx
│   │   │   ├── EmployeeStats.jsx
│   │   │   └── EmployeePagination.jsx
│   │   │
│   │   ├── services/
│   │   │   └── employeeService.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── db.json
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── eslint.config.js
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/KUNAL001-WEB/employee-management-dashboard.git
```

### 2. Navigate to the Project

```bash
cd employee-management-dashboard
```

### 3. Navigate to Frontend

```bash
cd frontend
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Start the React Application

```bash
npm run dev
```

Vite will provide a local development URL in the terminal.

## 🔌 API Setup

The project uses JSON Server to simulate a REST API for employee management.

Open another terminal and navigate to the frontend directory:

```bash
cd employee-management-dashboard/frontend
```

Start JSON Server:

```bash
npx json-server --watch db.json --port 3001
```

API endpoint:

```text
http://localhost:3001/employees
```

Make sure the API URL in `employeeService.js` matches this endpoint.

## 📦 Production Build

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## ⚡ Performance Optimization

The project uses the following React optimization techniques:

- React.memo()
- useMemo()
- useCallback()
- React.lazy()
- Suspense

## 🗂️ State Management

Redux Toolkit is used to manage shared employee data.

Concepts implemented:

- Redux Store
- Slices
- Reducers
- Actions
- useSelector()
- useDispatch()
- createAsyncThunk()
- Async API states (Loading, Success and Error)

## 📱 Responsive Design

Tailwind CSS is used to build a responsive interface for desktop, tablet and mobile devices.

## 👨‍💻 Developer

**Kunal Thakur**

GitHub: [KUNAL001-WEB](https://github.com/KUNAL001-WEB)

Project Repository: [Employee Management Dashboard](https://github.com/KUNAL001-WEB/employee-management-dashboard)

## 📌 Project Status

Under Development – Final responsive improvements, testing and project evaluation are in progress.# Employee Management Dashboard

A responsive Employee Management Dashboard developed using React.js, Vite, Tailwind CSS and Redux Toolkit.

This project is designed to manage employee records through a centralized dashboard with CRUD operations, API integration, search, filtering, sorting and pagination.

## 🚀 Features

### Dashboard
- Dashboard overview.
- Total employees count.
- Active employees count.
- Inactive employees count.

### Employee Management
- View employee records.
- Add new employees.
- View employee details.
- Edit employee information.
- Delete employee records.
- Form validation.

### Search and Filtering
- Search employees by name and email.
- Filter by department.
- Filter by employment status.
- Debounced search.

### Sorting and Pagination
- Sort employees by name.
- Sort employees by department.
- Sort employees by salary.
- Paginate employee records.
- Combine search, filters, sorting and pagination.

### Additional Features
- Redux Toolkit for state management.
- REST API integration using JSON Server.
- Loading and error states.
- Reusable React components.
- React performance optimization.
- Lazy loading and Suspense.
- Responsive UI using Tailwind CSS.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure |
| JavaScript (ES6+) | Programming |
| React.js | Frontend development |
| Vite | Development environment |
| Tailwind CSS | Styling |
| Redux Toolkit | State management |
| React Router DOM | Routing |
| REST API | Data communication |
| JSON Server | Mock backend API |
| Git & GitHub | Version control |

## 📁 Project Structure

```text
employee-management-dashboard/
│
├── day1/
├── day2/
├── day3/
├── day4/
├── day5/
├── day6/
├── day7/
│
├── frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── app/
│   │   │   └── store.js
│   │   │
│   │   ├── features/
│   │   │   └── employees/
│   │   │       └── employeeSlice.js
│   │   │
│   │   ├── hooks/
│   │   │   ├── useEmployeeData.js
│   │   │   └── useEmployeeFilters.js
│   │   │
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EmployeeList.jsx
│   │   │   ├── EmployeeCard.jsx
│   │   │   ├── EmployeeForm.jsx
│   │   │   ├── EmployeeFilters.jsx
│   │   │   ├── EmployeeStats.jsx
│   │   │   └── EmployeePagination.jsx
│   │   │
│   │   ├── services/
│   │   │   └── employeeService.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── db.json
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── eslint.config.js
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/KUNAL001-WEB/employee-management-dashboard.git
```

### 2. Navigate to the Project

```bash
cd employee-management-dashboard
```

### 3. Navigate to Frontend

```bash
cd frontend
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Start the React Application

```bash
npm run dev
```

Vite will provide a local development URL in the terminal.

## 🔌 API Setup

The project uses JSON Server to simulate a REST API for employee management.

Open another terminal and navigate to the frontend directory:

```bash
cd employee-management-dashboard/frontend
```

Start JSON Server:

```bash
npx json-server --watch db.json --port 3001
```

API endpoint:

```text
http://localhost:3001/employees
```

Make sure the API URL in `employeeService.js` matches this endpoint.

## 📦 Production Build

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## ⚡ Performance Optimization

The project uses the following React optimization techniques:

- React.memo()
- useMemo()
- useCallback()
- React.lazy()
- Suspense

## 🗂️ State Management

Redux Toolkit is used to manage shared employee data.

Concepts implemented:

- Redux Store
- Slices
- Reducers
- Actions
- useSelector()
- useDispatch()
- createAsyncThunk()
- Async API states (Loading, Success and Error)

## 📱 Responsive Design

Tailwind CSS is used to build a responsive interface for desktop, tablet and mobile devices.

## 👨‍💻 Developer

**Kunal Thakur**

GitHub: [KUNAL001-WEB](https://github.com/KUNAL001-WEB)

Project Repository: [Employee Management Dashboard](https://github.com/KUNAL001-WEB/employee-management-dashboard)

## 📌 Project Status

Under Development – Final responsive improvements, testing and project evaluation are in progress.