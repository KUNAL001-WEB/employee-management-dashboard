
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">

      <h1 className="text-6xl font-bold text-[#172d4d]">
        404
      </h1>

      <p className="text-gray-500 mt-4">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="mt-6 bg-[#2563eb] text-white px-6 py-2 rounded-lg hover:bg-blue-700"
      >
        Back to Dashboard
      </Link>

    </div>
  );
};

export default NotFoundPage;
