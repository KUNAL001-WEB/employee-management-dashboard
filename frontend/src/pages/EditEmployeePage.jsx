
import { useParams } from "react-router-dom";

const EditEmployeePage = () => {

  const { id } = useParams();

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">

      <h1 className="text-2xl font-bold text-[#172d4d]">
        Edit Employee
      </h1>

      <p className="mt-4 text-gray-600">
        Employee ID: {id}
      </p>

    </div>
  );
};

export default EditEmployeePage;
