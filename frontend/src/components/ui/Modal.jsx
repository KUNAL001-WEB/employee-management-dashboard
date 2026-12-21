import { useEffect, useId } from "react";

const Modal = ({ isOpen, onClose, title, children }) => {
    const titleId = useId();

    useEffect(() => {
        if (!isOpen) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="max-h-[calc(100vh_-_2rem)] w-full max-w-lg overflow-y-auto rounded-lg bg-white p-6 shadow-lg"
            >
                <div className="flex justify-between items-center mb-5">
                    <h2 id={titleId} className="text-[#172d4d] text-xl font-bold">
                        {title}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close dialog"
                        className="text-gray-500 hover:text-red-500 text-xl"
                    >
                        X
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
};

export default Modal