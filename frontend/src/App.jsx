
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layout/MainLayout";

import DashboardPage from "./pages/DashboardPage";
import EmployeesPage from "./pages/EmployeesPage";
import AddEmployeePage from "./pages/AddEmployeePage";
import EditEmployeePage from "./pages/EditEmployeePage";
import NotFoundPage from "./pages/NotFoundPage";
import ErrorBoundary from "./errors/ErrorBoundary";

function App() {
  return (

    <ErrorBoundary>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<MainLayout />}>
            <Route index element={<DashboardPage />} />

            <Route
              path="employees"
              element={<EmployeesPage />}
            />

            <Route
              path="employees/add"
              element={<AddEmployeePage />}
            />

            <Route
              path="employees/edit/:id"
              element={<EditEmployeePage />}
            />

            <Route
              path="*"
              element={<NotFoundPage />}
            />

          </Route>

        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
