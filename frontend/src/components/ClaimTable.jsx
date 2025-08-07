import { useNavigate } from "react-router-dom";
import { useClaims } from "../hooks/useDashboard"; // or "../hooks/useClaims"
// import { format } from "date-fns"; // optional, for cleaner date

const Badge = ({ label, variant }) => {
  const variants = {
    Medical: "bg-purple-100 text-purple-700",
    Vehicle: "bg-blue-100 text-blue-700",
    Property: "bg-yellow-100 text-yellow-700",
    Life: "bg-green-100 text-green-700",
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

const ClaimTable = () => {
  const { data, isLoading, isError, error } = useClaims();
 const navigate = useNavigate();
  if (isLoading) return <div className="p-6">Loading claims...</div>;
  if (isError) return <div className="p-6 text-red-500">Error: {error.message}</div>;

  const claims = data?.claims || [];

  return (
    <div className="p-6 sm:p-10">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Claims</h1>
        <p className="text-gray-500 text-sm">List of insurance claims</p>
      </div>

      <div className="overflow-x-auto rounded-lg shadow-sm bg-white border border-gray-200">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-600">
            <tr>
              <th className="px-6 py-3 text-left">Claim ID</th>
              <th className="px-6 py-3 text-left">Type</th>
              <th className="px-6 py-3 text-left">Amount</th>
              <th className="px-6 py-3 text-left">Status</th>
              {/* <th className="px-6 py-3 text-left">Date</th> */}
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y text-gray-800">
            {claims.map((claim, index) => (
              <tr key={claim._id || index} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-medium">{claim._id}</td>
                <td className="px-6 py-4"><Badge label={claim.claimType} variant={claim.claimType} /></td>
                <td className="px-6 py-4">₹{claim.amount?.toLocaleString() || "N/A"}</td>
                <td className="px-6 py-4"><Badge label={claim.status} variant={claim.status} /></td>
                {/* <td className="px-6 py-4">{format(new Date(claim.createdAt), "dd MMM yyyy")}</td> */}
                <td className="px-6 py-4 text-right">
                  <button 
                  onClick={()=>{
                    navigate(`/admin/claims/${claim._id}`)
                  }}
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm transition">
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

export default ClaimTable;
