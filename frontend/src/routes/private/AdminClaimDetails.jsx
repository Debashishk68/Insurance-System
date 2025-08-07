import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import AdminSidebar from "../../components/AdminSidebar";
import { useClaim } from "../../hooks/useDashboard";
import { useClaimUpdates } from "../../hooks/useAddPolicy"; // hook for mutation
import API_BASE_URL from "../../config/api";

const ClaimDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: claim, isLoading, isError, error } = useClaim(id);
  const { mutate: updateClaim, isPending } = useClaimUpdates();

  const [status, setStatus] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    if (claim) {
      console.log("claims",claim)
      setStatus(claim.status || "");
    }
  }, [claim]);

  if (isLoading) return <div className="p-8">Loading...</div>;
  if (isError || !claim)
    return (
      <div className="p-8 text-red-500">
        Error loading claim: {error?.message || "Unknown error"}
      </div>
    );

  const handleUpdate = () => {
    updateClaim(
      {
        id: claim._id,
        updates: { status, note },
      },
      {
        onSuccess: () => {
          alert("Claim status updated successfully!");
        },
        onError: (err) => {
          alert("Failed to update: " + err.message);
        },
      }
    );
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />

      <main className="flex-1 p-6 sm:p-10">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-blue-600 mb-6 hover:underline"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Claims
        </button>

        <h1 className="text-3xl font-bold mb-2">Claim #{claim._id}</h1>
        <p className="text-gray-600 mb-6 font-medium capitalize">{status}</p>

        {/* Customer Info & Claim Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold mb-1">Customer Info</h3>
            <p><strong>Name:</strong> {claim.user?.name || "N/A"}</p>
            <p><strong>Email:</strong> {claim.user?.email || "N/A"}</p>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-semibold mb-1">Claim Details</h3>
            <p><strong>Policy Type:</strong> {claim.claimType}</p>
            <p><strong>Filed Date:</strong> {new Date(claim.createdAt).toLocaleDateString()}</p>
            <p><strong>Claim Amount:</strong> ₹{claim.amount?.toLocaleString()}</p>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Description</h3>
          <p className="text-gray-800">{claim.description}</p>
        </div>

        {/* Uploaded Documents */}
        {claim.documents?.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Documents</h3>
            <ul className="list-disc list-inside text-blue-600 space-y-1">
              {claim.documents.map((doc, i) => {
                const fileName = doc.split("/").pop();
                return (
                  <li key={i}>
                    <a
                      href={`${API_BASE_URL}/${doc}`} // assuming express static serves from /uploads
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {fileName}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Update Claim Status */}
        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Update Claim Status</h3>

          <div className="mb-4">
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Note (optional)
            </label>
            <textarea
              rows="3"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          <button
            onClick={handleUpdate}
            disabled={isPending}
            className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition disabled:opacity-50"
          >
            {isPending ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </main>
    </div>
  );
};

export default ClaimDetails;
