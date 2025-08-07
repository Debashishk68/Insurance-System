import { useDashboard } from "../../hooks/useDashboard";
import Sidebar from "../../components/Sidebar"; // Update if your sidebar file has a different path

const MyClaims = () => {
  const { data, isLoading } = useDashboard();
  const claims = data?.claims || [];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-10">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">My Claims</h1>

        {isLoading ? (
          <p className="text-gray-500">Loading claims...</p>
        ) : claims.length === 0 ? (
          <p className="text-gray-500">No claims found.</p>
        ) : (
          <div className="grid gap-6">
            {claims.map((claim) => (
              <div
                key={claim._id}
                className="bg-white p-5 rounded-lg shadow-sm hover:shadow-md transition"
              >
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-lg font-semibold text-gray-800 capitalize">
                    {claim.claimType} Claim
                  </h2>
                  <span
                    className={`px-3 py-1 text-sm font-medium rounded-full ${
                      claim.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : claim.status === "Rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {claim.status}
                  </span>
                </div>

                <p className="text-sm text-gray-700 mb-1">
                  <strong>Amount:</strong> ₹{claim.amount?.toLocaleString()}
                </p>

                <p className="text-sm text-gray-600 mb-2">
                  <strong>Date:</strong>{" "}
                  {new Date(claim.createdAt).toLocaleDateString()}
                </p>

                <p className="text-gray-600 text-sm">
                  {claim.description.length > 100
                    ? `${claim.description.slice(0, 100)}...`
                    : claim.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default MyClaims;
