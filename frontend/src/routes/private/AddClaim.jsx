import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePolicies, useAddClaim } from "../../hooks/useAddPolicy";
import Sidebar from "../../components/Sidebar";

const AddClaim = () => {
  const navigate = useNavigate();
  const { data: policies, isLoading, isError } = usePolicies();
  const { mutate: addClaim, isPending } = useAddClaim();

  const [policyId, setPolicyId] = useState("");
  const [claimType, setClaimType] = useState("Medical");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [documents, setDocuments] = useState([]);

  const handleFileChange = (e) => {
    setDocuments([...e.target.files]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      policyId,
      claimType,
      amount,
      description,
      documents,
    };

    addClaim(data, {
      onSuccess: () => {
        alert("Claim submitted successfully!");
        navigate("/dashboard");
      },
      onError: (error) => {
        alert("Error: " + error.message);
      },
    });
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      <Sidebar />

      <main className="flex-grow flex items-center justify-center p-6 sm:p-10">
        <div className="bg-white shadow-lg rounded-2xl w-full max-w-3xl p-8 space-y-6">
          <h1 className="text-3xl font-semibold text-blue-800">
            Submit New Insurance Claim
          </h1>

          {isLoading && <p className="text-gray-500">Loading policies...</p>}
          {isError && <p className="text-red-500">Failed to load policies.</p>}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Policy Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Select Policy
              </label>
              <select
                value={policyId}
                onChange={(e) => setPolicyId(e.target.value)}
                required
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="" disabled>
                  Select your policy
                </option>
                {policies?.policy?.map((item) => (
                  <option key={item._id} value={item.policy._id}>
                    {item.policy.type.charAt(0).toUpperCase() + item.policy.type.slice(1)} Insurance - ₹
                    {item.policy.coverageAmount.toLocaleString()}
                  </option>
                ))}
              </select>
            </div>

            {/* Claim Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Claim Type
              </label>
              <select
                value={claimType}
                onChange={(e) => setClaimType(e.target.value)}
                required
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                {["Medical", "Vehicle", "Property", "Life"].map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Claim Amount (₹)
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Enter amount"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Describe the incident or reason for the claim"
              ></textarea>
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Upload PDF Document(s)
              </label>
              <input
                type="file"
                accept="application/pdf"
                multiple
                onChange={handleFileChange}
                className="block w-full text-sm text-gray-700"
              />
              {documents.length > 0 && (
                <ul className="list-disc ml-5 mt-2 text-sm text-gray-600 space-y-1">
                  {documents.map((file, idx) => (
                    <li key={idx}>{file.name}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-2 text-right">
              <button
                type="submit"
                disabled={isLoading || isError || isPending}
                className="bg-blue-600 text-white font-medium px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition disabled:opacity-50"
              >
                {isPending ? "Submitting..." : "Submit Claim"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default AddClaim;
