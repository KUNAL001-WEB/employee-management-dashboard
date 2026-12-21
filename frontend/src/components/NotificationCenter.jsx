import { useState } from "react";

const NotificationCenter = ({ notifications, onClear }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={
          notifications.length
            ? `Notifications, ${notifications.length} recent updates`
            : "Notifications"
        }
        aria-expanded={isOpen}
        aria-controls="notification-menu"
        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-[#172d4d] hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 0 0-4-5.7V5a2 2 0 1 0-4 0v.3A6 6 0 0 0 6 11v3.2a2 2 0 0 1-.6 1.4L4 17h5m6 0a3 3 0 0 1-6 0m6 0H9"
          />
        </svg>
        {notifications.length > 0 && (
          <span className="absolute -right-1 -top-1 min-w-5 rounded-full bg-red-600 px-1 text-center text-xs leading-5 text-white">
            {notifications.length > 9 ? "9+" : notifications.length}
          </span>
        )}
      </button>

      {isOpen && (
        <section
          id="notification-menu"
          aria-label="Recent notifications"
          aria-live="polite"
          className="absolute right-0 top-full z-30 mt-2 w-80 max-w-[calc(100vw_-_2rem)] overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-black/10"
        >
          <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-4 py-3">
            <h2 className="font-semibold text-[#172d4d]">Notifications</h2>
            <button
              type="button"
              onClick={onClear}
              disabled={notifications.length === 0}
              className="text-sm text-blue-600 hover:underline disabled:text-gray-400 disabled:no-underline"
            >
              Clear all
            </button>
          </div>

          {notifications.length === 0 ? (
            <p className="px-4 py-5 text-sm text-gray-500">
              No employee updates yet.
            </p>
          ) : (
            <ul className="max-h-80 space-y-3 overflow-y-auto p-4">
              {notifications.map((notification) => (
                <li
                  key={notification.id}
                  className="border-l-4 border-blue-500 bg-blue-50 px-3 py-2 rounded-r-lg"
                >
                  <p className="break-words text-sm text-gray-800">
                    {notification.message}
                  </p>
                  <time
                    className="text-xs text-gray-500"
                    dateTime={notification.createdAt}
                  >
                    {new Date(notification.createdAt).toLocaleString()}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
};

export default NotificationCenter;
