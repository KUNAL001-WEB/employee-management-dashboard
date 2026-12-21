import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    updateProfile,
    updatePreferences,
} from "../features/profile/profileSlice";

const SettingsPage = () => {
    const dispatch = useDispatch();

    const { profile, preferences } = useSelector(
        (state) => state.profile
    );

    const [profileForm, setProfileForm] = useState(profile);
    const [preferencesForm, setPreferencesForm] = useState(preferences);

    const [profileMessage, setProfileMessage] = useState("");
    const [preferencesMessage, setPreferencesMessage] = useState("");

    // Keep form values synchronized with Redux
    useEffect(() => {
        setProfileForm(profile);
    }, [profile]);

    useEffect(() => {
        setPreferencesForm(preferences);
    }, [preferences]);

    // Handle profile input changes
    const handleProfileChange = (e) => {
        const { name, value } = e.target;

        setProfileForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle preference changes
    const handlePreferenceChange = (e) => {
        const { name, value, type, checked } = e.target;

        setPreferencesForm((prev) => ({
            ...prev,
            [name]:
                type === "checkbox"
                    ? checked
                    : name === "employeesPerPage"
                        ? Number(value)
                        : value,
        }));
    };

    // Save profile to Redux
    const handleProfileSubmit = (e) => {
        e.preventDefault();

        if (!profileForm.name.trim()) {
            setProfileMessage("Name is required.");
            return;
        }

        if (!profileForm.email.trim()) {
            setProfileMessage("Email is required.");
            return;
        }

        dispatch(updateProfile(profileForm));

        setProfileMessage("Profile updated successfully!");

        setTimeout(() => setProfileMessage(""), 3000);
    };

    // Save preferences to Redux
    const handlePreferencesSubmit = (e) => {
        e.preventDefault();

        dispatch(updatePreferences(preferencesForm));

        setPreferencesMessage("Preferences saved successfully!");

        setTimeout(() => setPreferencesMessage(""), 3000);
    };

    return (
        <div className="max-w-5xl mx-auto">

            {/* Page Heading */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-[#172d4d]">
                    Settings
                </h1>

                <p className="text-gray-500 mt-2">
                    Manage your profile and application preferences.
                </p>
            </div>

            {/* Profile Settings */}
            <section className="bg-white rounded-xl shadow-sm p-6 mb-6">

                <div className="mb-6">
                    <h2 className="text-xl font-semibold text-[#172d4d]">
                        Profile Information
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Update your personal and professional information.
                    </p>
                </div>

                <form onSubmit={handleProfileSubmit}>

                    {/* Profile Avatar */}
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-2xl font-bold overflow-hidden">
                            {profileForm.avatar ? (
                                <img
                                    src={profileForm.avatar}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                profileForm.name?.trim().charAt(0).toUpperCase() || "U"
                            )}
                        </div>

                        <div>
                            <p className="font-semibold text-gray-800">
                                {profileForm.name || "Your Name"}
                            </p>

                            <p className="text-sm text-gray-500">
                                {profileForm.jobTitle || "Your Job Title"}
                            </p>
                        </div>
                    </div>

                    {/* Profile Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={profileForm.name || ""}
                                onChange={handleProfileChange}
                                placeholder="Enter your name"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={profileForm.email || ""}
                                onChange={handleProfileChange}
                                placeholder="Enter your email"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Phone Number
                            </label>

                            <input
                                type="tel"
                                name="phone"
                                value={profileForm.phone || ""}
                                onChange={handleProfileChange}
                                placeholder="Enter phone number"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Job Title
                            </label>

                            <input
                                type="text"
                                name="jobTitle"
                                value={profileForm.jobTitle || ""}
                                onChange={handleProfileChange}
                                placeholder="Enter job title"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Department
                            </label>

                            <input
                                type="text"
                                name="department"
                                value={profileForm.department || ""}
                                onChange={handleProfileChange}
                                placeholder="Enter department"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                    </div>

                    {profileMessage && (
                        <p className="text-sm text-green-600 mt-4">
                            {profileMessage}
                        </p>
                    )}

                    <div className="flex justify-end mt-6">
                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition"
                        >
                            Save Profile
                        </button>
                    </div>

                </form>
            </section>

            {/* Preferences */}
            <section className="bg-white rounded-xl shadow-sm p-6">

                <div className="mb-6">
                    <h2 className="text-xl font-semibold text-[#172d4d]">
                        Application Preferences
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Customize your dashboard experience.
                    </p>
                </div>

                <form onSubmit={handlePreferencesSubmit}>

                    {/* Notifications */}
                    <h3 className="font-semibold text-gray-800 mb-4">
                        Notifications
                    </h3>

                    <div className="space-y-4 mb-7">

                        {[
                            {
                                name: "employeeUpdates",
                                label: "Employee Updates",
                                description: "Get notified when employee records are added, updated or deleted.",
                            },
                            {
                                name: "dashboardNotifications",
                                label: "Dashboard Notifications",
                                description: "Show notifications inside your dashboard.",
                            },
                        ].map((item) => (
                            <label
                                key={item.name}
                                className="flex justify-between items-center gap-4 cursor-pointer"
                            >
                                <div>
                                    <p className="font-medium text-gray-700">
                                        {item.label}
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        {item.description}
                                    </p>
                                </div>

                                <input
                                    type="checkbox"
                                    name={item.name}
                                    checked={preferencesForm[item.name] || false}
                                    onChange={handlePreferenceChange}
                                    className="h-6 w-6 shrink-0 accent-blue-600 cursor-pointer"
                                />
                            </label>
                        ))}

                    </div>

                    <hr className="my-6" />

                    {/* Dashboard Preferences */}
                    <h3 className="font-semibold text-gray-800 mb-4">
                        Dashboard Preferences
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Employees Per Page
                            </label>

                            <select
                                name="employeesPerPage"
                                value={preferencesForm.employeesPerPage}
                                onChange={handlePreferenceChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                            >
                                <option value={5}>5 Employees</option>
                                <option value={10}>10 Employees</option>
                                <option value={15}>15 Employees</option>
                                <option value={20}>20 Employees</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Default Sorting
                            </label>

                            <select
                                name="defaultSort"
                                value={preferencesForm.defaultSort}
                                onChange={handlePreferenceChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                            >
                                <option value="name-asc">Name (A-Z)</option>
                                <option value="name-desc">Name (Z-A)</option>
                                <option value="salary-asc">Salary (Low to High)</option>
                                <option value="salary-desc">Salary (High to Low)</option>
                            </select>
                        </div>

                    </div>

                    {preferencesMessage && (
                        <p className="text-sm text-green-600 mt-4">
                            {preferencesMessage}
                        </p>
                    )}

                    <div className="flex justify-end mt-6">
                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition"
                        >
                            Save Preferences
                        </button>
                    </div>

                </form>
            </section>

        </div>
    );
};

export default SettingsPage;