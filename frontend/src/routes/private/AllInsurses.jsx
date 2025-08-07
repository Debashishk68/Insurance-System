import { useNavigate } from "react-router-dom";
import { useGetInsurances } from "../hooks/useDashboard"; // you’ll need this hook

const Badge = ({ label, variant }) => {
  const variants = {
    Approved: "bg-green-100 text-green-700",
    Pending: "bg-orange-100 text-orange-700",
    Rejected: "bg-red-100 text-red-700",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${variants[variant] || "bg-gray-200 text-gray-700"}`}>
      {label}
    </span>
  );
};

const AllInsurancesPage = () => {
  const { data, isLoading, isError, error } = useGetInsurances();
  const navigate = useNavigate();

  if (isLoading) return <div className="p-6">Loading insurances...</div>;
  if (isError) return <div className="p-6 text-red-500">Error: {error.message}</div>;

  const insurances = data?.insurances || [];

  return (
    <div className="p-6 sm:p-10">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">Insurance Requests</h1>
      <div className="overflow-x-auto bg-white border border-gray-200 rounded-lg shadow">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-xs text-gray-600 uppercase">
            <tr>
              <th className="px-6 py-3 text-left">ID</th>
              <th className="px-6 py-3 text-left">User</th>
              <th className="px-6 py-3 text-left">Type</th>
              <th className="px-6 py-3 text-left">Amount</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y text-gray-800">
            {insurances.map((insurance) => (
              <tr key={insurance._id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4">{insurance._id}</td>
                <td className="px-6 py-4">{insurance.user?.name || "N/A"}</td>
                <td className="px-6 py-4">{insurance.insuranceType}</td>
                <td className="px-6 py-4">₹{insurance.amount}</td>
                <td className="px-6 py-4">
                  <Badge label={insurance.status} variant={insurance.status} />
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => navigate(`/admin/insurance/${insurance._id}`)}
                    className="text-blue-600 hover:underline text-sm"
                  >
                    Review
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllInsurancesPage;
