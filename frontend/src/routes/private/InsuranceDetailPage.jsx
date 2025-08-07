import { useParams, useNavigate } from "react-router-dom";
import { useGetInsuranceById, useUpdateInsuranceStatus } from "../hooks/useDashboard";

const InsuranceDetailPage = () => {
  const { id } = useParams();
  const { data, isLoading, isError, error } = useGetInsuranceById(id);
  const { mutate: updateStatus } = useUpdateInsuranceStatus();
  const navigate = useNavigate();

  if (isLoading) return <div className="p-6">Loading insurance details...</div>;
  if (isError) return <div className="p-6 text-red-500">Error: {error.message}</div>;

  const insurance = data?.insurance;

  const handleStatusChange = (status) => {
    updateStatus(
      { id, status },
      {
        onSuccess: () => navigate("/admin/insurances"),
      }
    );
  };

  return (
    <div className="p-6 sm:p-10">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">Insurance Details</h1>
      <div className="bg-white shadow p-6 border rounded-lg">
        <p><strong>ID:</strong> {insurance._id}</p>
        <p><strong>User:</strong> {insurance.user?.name || "N/A"}</p>
        <p><strong>Type:</strong> {insurance.insuranceType}</p>
        <p><strong>Amount:</strong> ₹{insurance.amount}</p>
        <p><strong>Status:</strong> {insurance.status}</p>
        <p><strong>Description:</strong> {insurance.description}</p>
      </div>

      <div className="mt-6 flex gap-4">
        <button
          onClick={() => handleStatusChange("Approved")}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Approve
        </button>
        <button
          onClick={() => handleStatusChange("Rejected")}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Reject
        </button>
        <button
          onClick={() => navigate("/admin/insurances")}
          className="ml-auto text-gray-600 underline"
        >
          Back
        </button>
      </div>
    </div>
  );
};

export default InsuranceDetailPage;
