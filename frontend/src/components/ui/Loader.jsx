const Loader = ({ message = "Loading..." }) => {

  return (
    <div className="flex flex-col items-center justify-center py-12">

      <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin">
      </div>

      <p className="text-gray-500 mt-3 text-sm">
        {message}
      </p>

    </div>
  );
};

export default Loader;