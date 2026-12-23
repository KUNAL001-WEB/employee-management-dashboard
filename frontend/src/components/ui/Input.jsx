import { useId } from "react";

const Input = ({
    label,
    name,
    id,
    type = "text",
    value,
    onChange,
    placeholder,
    error,
    inputRef,
    className = "",
    labelClassName = "",
    containerClassName = "",
    ...inputProps
}) => {
    const generatedId = useId();
    const inputId = id || name || generatedId;

    return (
        <div className={containerClassName}>
            <label
                htmlFor={inputId}
                className={`block text-sm font-medium text-gray-700 mb-1 ${labelClassName}`}
            >
                {label}
            </label>
            <input
                {...inputProps}
                ref={inputRef}
                id={inputId}
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${inputId}-error` : undefined}
                className={`w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${
                    error ? "border-red-500" : "border-gray-300"
                } ${className}`}
            />
            {error && (
                <p id={`${inputId}-error`} className="text-red-500 text-xs mt-1">
                    {error}
                </p>
            )}
        </div>
    );
};

export default Input