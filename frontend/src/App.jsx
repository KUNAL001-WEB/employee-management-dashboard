import React, { lazy, Suspense } from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layout/MainLayout";

import ErrorBoundary from "./errors/ErrorBoundary";

// Lazy Loading
const DashboardPage = lazy(() =>
  import("./pages/DashboardPage")
);

const EmployeesPage = lazy(() =>
  import("./pages/EmployeesPage")
);

const AddEmployeePage = lazy(() =>
  import("./pages/AddEmployeePage")
);

const EditEmployeePage = lazy(() =>
  import("./pages/EditEmployeePage")
);

const SettingsPage = lazy(() =>
  import("./pages/SettingsPage")
);

const NotFoundPage = lazy(() =>
  import("./pages/NotFoundPage")
);


function App() {

  return (

    <ErrorBoundary>

      <BrowserRouter>

        <Suspense
          fallback={
            <div className="flex justify-center items-center min-h-screen">

              <div className="text-blue-600 text-lg font-semibold">
                Loading Page...
              </div>

            </div>
          }
        >

          <Routes>

            <Route path="/" element={<MainLayout />}>

              <Route
                index
                element={<DashboardPage />}
              />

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
                path="settings"
                element={<SettingsPage />}
              />

              <Route
                path="*"
                element={<NotFoundPage />}
              />

            </Route>

          </Routes>

        </Suspense>

      </BrowserRouter>

    </ErrorBoundary>

  );

}

export default App;