import Sidebar from '../../components/AdminSidebar';
import StatCard from '../../components/StatCard';
import ActivityTable from '../../components/ActivityTable';

import { useUsers } from '../../hooks/useDashboard';
import { usegetallpolicies } from '../../hooks/useAddPolicy';
import { useClaims } from '../../hooks/useDashboard';

const AdminDashboard = () => {
  const { data: users, isLoading: loadingUsers, isError: errorUsers } = useUsers();
  const { data: policies, isLoading: loadingPolicies, isError: errorPolicies } = usegetallpolicies();
  const { data: claims, isLoading: loadingClaims, isError: errorClaims } = useClaims();

  const isLoading = loadingUsers || loadingPolicies || loadingClaims;
  const isError = errorUsers || errorPolicies || errorClaims;

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8 bg-gray-50 min-h-screen">
        <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>

        {isLoading ? (
          <p className="text-gray-500">Loading data...</p>
        ) : isError ? (
          <p className="text-red-500 font-medium">
            Failed to load dashboard data. Please try again later.
          </p>
        ) : (
          <>
            <div className="grid sm:grid-cols-3 gap-6">
              <StatCard
                title="Total Customers"
                value={users?.users?.length || 0}
             
              />
              <StatCard
                title="Active Policies"
                value={policies?.policies?.length || 0}
            
              />
              <StatCard
                title="Claims Processed"
                value={claims?.claims?.length || 0}
               
              />
            </div>

            <h3 className="text-lg font-semibold mt-10 mb-4">Recent Claims</h3>
            <ActivityTable
              data={
                claims?.claims?.slice(0, 5).map((claim) => ({
                  date: new Date(claim.createdAt).toLocaleDateString(),
                  activity: `Claim ${claim.status}`,
                  details: `Claim ID: ${claim._id}, Amount: ₹${claim.amount}`
                })) || []
              }
            />
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
