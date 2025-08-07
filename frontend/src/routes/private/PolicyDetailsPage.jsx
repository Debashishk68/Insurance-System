import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import PolicyCard from '../../components/PolicyCard';
import { usePolicies } from '../../hooks/useAddPolicy';

const PolicyDetails = () => {
  const { data: policies, isLoading, isError } = usePolicies();
   console.log(policies?.policy[0]?.status)
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-50 min-h-screen">
        <Navbar />

        <div className="p-8">
          <h2 className="text-2xl font-bold mb-6">All Policies</h2>

          {isLoading ? (
            <p className="text-gray-600">Loading policies...</p>
          ) : isError ? (
            <p className="text-red-500">Failed to load policies.</p>
          ) : policies?.length === 0 ? (
            <p className="text-gray-500">No policies found.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {policies.policy.map((policyReq,idx) => (
                <PolicyCard
                  key={policyReq._id}
                  number={policyReq._id}
                  title={`${policyReq.policy.type.charAt(0).toUpperCase() + policyReq.policy.type.slice(1)} Insurance`}
                  desc={policyReq.policy.coverageDetails}
                  status={policies?.policy[idx]?.status}
                  // You can pass more info like status={policyReq.status}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PolicyDetails;
