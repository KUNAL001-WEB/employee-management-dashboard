import React from 'react'
import Input from "./ui/Input";

const EmployeeFilters = ({ search,
    setSearch,
    department,
    setDepartment,
    status,
    setStatus,
    departments,
}) => {
    return (
        <div className="bg-white p-5 rounded-xl shadow-sm mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                {/* Search Input */}

                <Input
                    label="Search employees"
                    labelClassName="sr-only"
                    name="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search by name or email"
                    containerClassName="mb-0"
                    className="border-gray-200 px-4 py-3"
                />

                {/* Department filter */}

                <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="All">All Departments</option>

                    {departments.map((dept) => (
                        <option key={dept} value={dept}>
                            {dept}
                        </option>
                    ))}
                </select>

                {/* Status Filter */}
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"

                >
                    <option value="All">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>

            </div>
        </div>
    )
}

export default EmployeeFilters