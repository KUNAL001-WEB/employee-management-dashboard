const Button = ({
    children,
    onClick,
    type = "button",
    variant = "primary",
    disabled = false,
    className = "",
    ...buttonProps
}) => {
    const variants = {
        primary: "bg-[#2563eb] hover:bg-blue-700 text-white",
        secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
        danger: "bg-red-500 hover:bg-red-600 text-white",
    };

    return (
        <button
            {...buttonProps}
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant] ?? variants.primary} ${className}`}
        >
            {children}
        </button>
    );
};

export default Button