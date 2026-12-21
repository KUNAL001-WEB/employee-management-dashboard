import { useMemo } from "react";

const EmployeeStats = ({ employees, loading }) => {

    // Memoize Employee Statistics
    const stats = useMemo(() => {

        const total = employees.length;

        const active = employees.filter(
            emp => emp.status === "Active"
        ).length;

        const inactive = employees.filter(
            emp => emp.status === "Inactive"
        ).length;

        return [
            {
                title: "Total Employees",
                value: total,
                color: "text-[#172d4d]"
            },
            {
                title: "Active Employees",
                value: active,
                color: "text-green-600"
            },
            {
                title: "Inactive Employees",
                value: inactive,
                color: "text-red-500"
            }
        ];

    }, [employees]);


    return (

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5 my-[25px]">

            {stats.map((item) => (

                <div
                    key={item.title}
                    className="bg-white p-4 sm:p-[22px] rounded-[10px] shadow-sm"
                >

                    <p className="text-sm sm:text-base text-gray-500">
                        {item.title}
                    </p>

                    <h2 className={`${item.color} text-2xl sm:text-3xl font-bold mt-2`}>
                        {loading ? "—" : item.value}
                    </h2>

                </div>

            ))}

        </div>

    );

};

export default EmployeeStats;