import { useNavigate } from "react-router-dom";
import { useAllPolicies } from "../hooks/useDashboard";

const Badge = ({ label, variant }) => {
  const variants = {
    Active: "bg-green-100 text-green-700",
    Expired: "bg-red-100 text-red-700",
    Auto: "bg-blue-100 text-blue-700",
    Health: "bg-purple-100 text-purple-700",
    Life: "bg-yellow-100 text-yellow-700",
    Home: "bg-indigo-100 text-indigo-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${
        variants[variant] || "bg-gray-200 text-gray-700"
      }`}
    >
      {label}
    </span>
  );
};

const PolicyTable = () => {
  const navigate = useNavigate();
  const { data, isLoading, isError, error } = useAllPolicies();

  if (isLoading) return <div className="p-6">Loading policies...</div>;
  if (isError)
    return <div className="p-6 text-red-500">Error: {error.message}</div>;

  const policies = data?.policies || [];

  return (
    <div className="p-6 sm:p-10">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Policies</h1>
        <p className="text-gray-500 text-sm">
          Overview of all customer policies
        </p>
      </div>

      <div className="overflow-x-auto rounded-lg shadow-sm bg-white border border-gray-200">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-600">
            <tr>
              <th className="px-6 py-3 text-left">Policy #</th>
              <th className="px-6 py-3 text-left">Type</th>
              <th className="px-6 py-3 text-left">Coverage</th>
              <th className="px-6 py-3 text-left">Premium</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y text-gray-800">
            {policies.map((policy, idx) => (
              <tr
                key={policy._id || idx}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4 font-medium">{policy._id}</td>
                <td className="px-6 py-4">
                  <Badge
                    label={policy.type}
                    variant={policy.type}
                  />
                </td>
                <td className="px-6 py-4">
                  ₹
                  {policy.coverageAmount
                    ? policy.coverageAmount.toLocaleString()
                    : "N/A"}
                </td>
                <td className="px-6 py-4">
                  ₹{policy.premium ? policy.premium.toLocaleString() : "N/A"}
                </td>

                <td className="px-6 py-4">
                  <Badge
                    label={policy.isActive ? "Active" : "Expired"}
                    variant={policy.isActive ? "Active" : "Expired"}
                  />
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                  onClick={()=>{
                    navigate(`/admin/policy/${policy._id}`);
                  }}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    View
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

export default PolicyTable;
