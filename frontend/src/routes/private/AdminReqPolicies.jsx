import React from "react";
import { useGetRequestedPolicies } from "../../hooks/useAddPolicy";
import AdminSidebar from "../../components/AdminSidebar";
import { User, FileText, Clock, CheckCircle, XCircle } from "lucide-react";
import { useHandlePolicyReq } from "../../hooks/useAddPolicy";

const AdminRequestedPolicies = () => {
  const { data, isLoading, isError } = useGetRequestedPolicies();
  const { mutate, isLoading: isMutating } = useHandlePolicyReq();

  const handleApprove = (id) => {
    mutate({ requestId: id, status: "approved" });
  };

  const handleReject = (id) => {
    mutate({ requestId: id, status: "rejected" });
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />

      <div className="flex-1 p-6 overflow-auto">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Requested Policies
        </h1>

        {isLoading && <div className="text-gray-500">Loading...</div>}
        {isError && (
          <div className="text-red-500">Failed to load policy requests</div>
        )}

        {!isLoading &&
          !isError &&
          data?.requests?.map((req) => (
            <div
              key={req._id}
              className="bg-white rounded-xl shadow p-4 border border-gray-200 hover:shadow-md transition-all mb-4"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between gap-4 mb-2">
                {/* User Info */}
                <div className="flex items-center gap-2">
                  <User className="text-blue-500 w-5 h-5" />
                  <div>
                    <div className="font-medium text-gray-800">
                      {req.user?.name || "Unknown User"}
                    </div>
                    <div className="text-sm text-gray-500">
                      {req.user?.email}
                    </div>
                    <div className="text-sm text-gray-500">
                      {req.user?.phone}
                    </div>
                  </div>
                </div>

                {/* Policy Info */}
                <div className="flex items-center gap-2">
                  <FileText className="text-green-500 w-5 h-5" />
                  <div>
                    <div className="text-gray-700 font-medium">
                      {req.policy?._id?.toUpperCase().slice(0, 8) ||
                        "Unknown Policy"}
                    </div>
                    <div className="text-sm text-gray-500">
                      Category: {req.policy?.type}
                    </div>
                    <div className="text-sm text-gray-500">
                      Coverage: ₹{req.policy?.coverageAmount} | Premium: ₹
                      {req.policy?.premium}
                    </div>
                  </div>
                </div>

                {/* Date Info */}
                <div className="flex items-center gap-2 text-gray-500">
                  <Clock className="w-5 h-5" />
                  <span>{new Date(req.createdAt).toLocaleString()}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-4">
                <button
                  onClick={() => handleApprove(req._id)}
                  disabled={isMutating}
                  className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded hover:bg-green-200 transition"
                >
                  <CheckCircle className="w-4 h-4" />
                  Approve
                </button>
                <button
                  onClick={() => handleReject(req._id)}
                  disabled={isMutating}
                  className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 transition"
                >
                  <XCircle className="w-4 h-4" />
                  Reject
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default AdminRequestedPolicies;
