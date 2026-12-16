import Button from "./Button";

const ErrorState = ({
    title = "Unable to load employees",
    message = "We couldn't retrieve the employee data.",
    onRetry,
}) => (
    <div
        role="alert"
        className="bg-red-50 border border-red-200 rounded-lg p-5 text-red-800"
    >
        <h2 className="font-semibold">{title}</h2>
        <p className="text-sm mt-1">{message}</p>
        {onRetry && (
            <Button
                type="button"
                variant="secondary"
                onClick={onRetry}
                className="mt-4"
            >
                Try again
            </Button>
        )}
    </div>
);

export default ErrorState;
