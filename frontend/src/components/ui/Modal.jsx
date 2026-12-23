import { useEffect, useId, useRef } from "react";

const Modal = ({ isOpen, onClose, title, children }) => {
    const titleId = useId();
    const dialogRef = useRef(null);
    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        if (!isOpen) return undefined;

        const dialog = dialogRef.current;
        if (!dialog) return undefined;

        const previouslyFocusedElement = document.activeElement;
        const getFocusableElements = () =>
            Array.from(
                dialog.querySelectorAll(
                    'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
                )
            ).filter((element) => element.getClientRects().length > 0);

        const focusableElements = getFocusableElements();
        (focusableElements[0] || dialog).focus();

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onCloseRef.current();
                return;
            }

            if (event.key !== "Tab") return;

            const elements = getFocusableElements();
            if (elements.length === 0) {
                event.preventDefault();
                dialog.focus();
                return;
            }

            const firstElement = elements[0];
            const lastElement = elements[elements.length - 1];

            if (
                event.shiftKey &&
                (document.activeElement === firstElement ||
                    !dialog.contains(document.activeElement))
            ) {
                event.preventDefault();
                lastElement.focus();
            } else if (
                !event.shiftKey &&
                (document.activeElement === lastElement ||
                    !dialog.contains(document.activeElement))
            ) {
                event.preventDefault();
                firstElement.focus();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            if (
                previouslyFocusedElement instanceof HTMLElement &&
                previouslyFocusedElement.isConnected
            ) {
                previouslyFocusedElement.focus();
            }
        };
    }, [isOpen]);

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
                ref={dialogRef}
                tabIndex={-1}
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