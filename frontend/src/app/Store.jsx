import {
  createListenerMiddleware,
  configureStore,
  isAnyOf,
  nanoid,
} from "@reduxjs/toolkit";

import employeeReducer, {
  addEmployeeAsync,
  deleteEmployeeAsync,
  updateEmployeeAsync,
} from "../features/employees/EmployeeSlice";

import profileReducer, {
  loadProfileFromStorage,
} from "../features/profile/profileSlice";
import notificationReducer, {
  addNotification,
} from "../features/notifications/notificationSlice";

const employeeNotificationListener = createListenerMiddleware();

employeeNotificationListener.startListening({
  matcher: isAnyOf(
    addEmployeeAsync.fulfilled,
    updateEmployeeAsync.fulfilled,
    deleteEmployeeAsync.fulfilled,
  ),
  effect: (action, listenerApi) => {
    if (!listenerApi.getState().profile.preferences.employeeUpdates) {
      return;
    }

    const isDelete = action.type === deleteEmployeeAsync.fulfilled.type;
    const employee = isDelete
      ? listenerApi
          .getOriginalState()
          .employees.employees.find(
            (item) => String(item.id) === String(action.payload)
          )
      : action.payload;

    const actionLabel = isDelete
      ? "deleted"
      : action.type === addEmployeeAsync.fulfilled.type
        ? "added"
        : "updated";
    const employeeName = employee?.name || "An employee";

    listenerApi.dispatch(
      addNotification({
        id: nanoid(),
        message: `${employeeName} was ${actionLabel}.`,
        createdAt: new Date().toISOString(),
      })
    );
  },
});

export const Store = configureStore({
  reducer: {
    employees: employeeReducer,
    profile: profileReducer,
    notifications: notificationReducer,
  },
  preloadedState: {
    profile: loadProfileFromStorage(),
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(employeeNotificationListener.middleware),
});

let previousProfileState = Store.getState().profile;

// Persist profile and preferences in localStorage
Store.subscribe(() => {
  const currentProfileState = Store.getState().profile;
  if (currentProfileState === previousProfileState) return;
  previousProfileState = currentProfileState;

  const { profile, preferences } = currentProfileState;

  try {
    localStorage.setItem("userProfile", JSON.stringify(profile));
    localStorage.setItem("userPreferences", JSON.stringify(preferences));
  } catch (error) {
    console.error("Unable to save profile:", error);
  }
});