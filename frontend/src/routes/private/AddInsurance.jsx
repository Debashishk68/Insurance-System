import React, { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar"; // Assuming Sidebar exists
import { useAddPolicyRequest, usegetallpolicies } from "../../hooks/useAddPolicy";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddPolicyRequest = () => {
  const [policies, setPolicies] = useState([]);
  const [selectedPolicy, setSelectedPolicy] = useState("");
  const [message, setMessage] = useState("");
  const { data: policiesData, isSuccess } = usegetallpolicies();
  const { mutate: requestPolicy, isPending } = useAddPolicyRequest();
  const navigate = useNavigate();


  useEffect(() => {
    if (policiesData) {
      setPolicies(policiesData.policies);
    }
  }, [policiesData, isSuccess]);

  const handleRequest = () => {
    try {
      requestPolicy(selectedPolicy, {
        onSuccess: () => {
          // navigate("/admin/policies");
        },
        onError: (error) => {
          toast.error(`Error: ${error.message}`);
        },
      });
      // setMessage("Policy request sent successfully.");
    } catch (err) {
      console.error("Error sending request:", err);
      const errorMsg =
        err.response?.data?.message || "Failed to send policy request.";
      setMessage(errorMsg);
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
              <ToastContainer position='top-right'/>

        <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-3xl font-bold text-blue-700 mb-6 border-b pb-2">
            Choose a Policy
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {policies.map((policy) => (
              <div
                key={policy._id}
                onClick={() => setSelectedPolicy(policy._id)}
                className={`p-4 border-2 rounded-xl transition duration-300 ease-in-out cursor-pointer shadow-sm hover:shadow-md hover:scale-[1.02]
                  ${
                    selectedPolicy === policy._id
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 bg-white"
                  }
                `}
              >
                <h3 className="text-xl font-semibold text-blue-800">
                  {policy.type?.toUpperCase()}
                </h3>
                <ul className="mt-2 text-sm text-gray-700 space-y-1">
                  <li>
                    <strong>Policy #:</strong> {(policy._id).toUpperCase().slice(0, 8)}
                  </li>
                  <li>
                    <strong>Coverage:</strong> ₹
                    {policy.coverageAmount.toLocaleString()}
                  </li>
                  <li>
                    <strong>Premium:</strong> ₹{policy.premium.toLocaleString()}
                  </li>
                  <li>
                    <strong>Deductible:</strong> ₹
                    {policy.deductible.toLocaleString()}
                  </li>
                  <li>
                    <strong>Status:</strong>{" "}
                    <span
                      className={
                        policy.isActive
                          ? "text-green-600 font-medium"
                          : "text-red-600 font-medium"
                      }
                    >
                      {policy.isActive ? "Active" : "Inactive"}
                    </span>
                  </li>
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <button
              onClick={handleRequest}
              className="bg-blue-600 hover:bg-blue-700 transition text-white text-lg px-8 py-3 rounded-full shadow-md"
            >
              {isPending ? "Requesting..." : "Request Selected Policy"}
            </button>
          </div>

          {message && (
            <p className="mt-6 text-center text-green-600 text-lg font-medium">
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddPolicyRequest;
