import { createSlice } from "@reduxjs/toolkit";

// Default Profile
const defaultProfile = {
name: "Kunal Thakur",
email: "kunal@example.com",
phone: "",
jobTitle: "Frontend Developer",
department: "IT",
avatar: "",
};

// Default Preferences
const defaultPreferences = {
employeeUpdates: true,
dashboardNotifications: false,
employeesPerPage: 5,
defaultSort: "name-asc",
};

// Load saved profile
export const loadProfileFromStorage = () => {
try {
const savedProfile = localStorage.getItem("userProfile");

const savedPreferences = localStorage.getItem("userPreferences");

return {
  profile: savedProfile
    ? { ...defaultProfile, ...JSON.parse(savedProfile) }
    : defaultProfile,

  preferences: savedPreferences
    ? { ...defaultPreferences, ...JSON.parse(savedPreferences) }
    : defaultPreferences,
};

} catch (error) {

console.error("Unable to load saved profile:", error);

return {
  profile: defaultProfile,
  preferences: defaultPreferences,
};

}
};

const profileSlice = createSlice({

name: "profile",

initialState: loadProfileFromStorage(),

reducers: {

// Update Profile
updateProfile: (state, action) => {

  state.profile = {
    ...state.profile,
    ...action.payload,
  };

},

// Update Preferences
updatePreferences: (state, action) => {

  state.preferences = {
    ...state.preferences,
    ...action.payload,
  };

},

// Reset Profile
resetProfile: (state) => {

  state.profile = defaultProfile;
  state.preferences = defaultPreferences;

},

},

});

export const {
updateProfile,
updatePreferences,
resetProfile,
} = profileSlice.actions;

export default profileSlice.reducer;