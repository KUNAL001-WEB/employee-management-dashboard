const EmptyState = ({
    title = "No Data Found",
    message = "There is currently no data to display."
}) => {
    return (
        <div className="bg-white rounded-lg shadow-sm p-10 text-center">

            <h3 className="text-[#172d4d] text-xl font-semibold mb-2">
                {title}
            </h3>

            <p className="text-gray-500 text-sm">
                {message}
            </p>

        </div>
    );
};

export default EmptyState