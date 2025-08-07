import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import PolicyCard from "../../components/PolicyCard";
import ActivityItem from "../../components/ActivityItem";
import { FileText, CreditCard } from "lucide-react";
import { useDashboard } from "../../hooks/useDashboard";

const Dashboard = () => {
  const { data, isLoading, isError, error } = useDashboard();
  console.log(data.recentPolicies);

  const userName =
    localStorage.getItem("userName") || data?.user?.name || "User";

  if (isLoading) {
    return <div className="p-8">Loading...</div>;
  }
  

  if (isError) {
    return (
      <div className="p-8 text-red-600 font-semibold">
        Error loading dashboard:{" "}
        {error?.message || "Something went wrong. Please try again."}
      </div>
    );
  }

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className="p-8">
          <h2 className="text-2xl font-bold mb-4">
            Welcome back, {userName.split(" ")[0]}
          </h2>

          {/* Policies Section */}
          <section>
            <h3 className="text-lg font-semibold mb-4">Your Policies</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {data?.recentPolicies?.length > 0 ? (
                data.recentPolicies.map((policyItem, idx) => {
                  const { policy } = policyItem;
                  const image =
                    policy.type === "auto"
                      ? "https://images.unsplash.com/photo-1616266552716-432b1a38c96c?auto=format&fit=crop&w=600&q=80"
                      : policy.type === "home"
                      ? "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"
                      : "https://images.unsplash.com/photo-1588776814546-ec7e9f27ff10?auto=format&fit=crop&w=600&q=80";

                  return (
                    <PolicyCard
                      key={policyItem._id || idx}
                      number={policyItem._id}
                      desc={policy.coverageDetails}
                      image={image}
                      status={policyItem.status}
                      title={policyItem.policy.type}
                    />
                  );
                })
              ) : (
                <p className="text-gray-500">No policies found.</p>
              )}
            </div>
          </section>

          {/* Recent Activity Section */}
          <section className="mt-8">
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {/* Show recent claims */}
              {data?.claims?.length > 0 ? (
                data.claims.map((claim, idx) => (
                  <ActivityItem
                    key={claim._id || idx}
                    icon={<FileText size={20} />}
                    title={`Claim ${claim._id || "N/A"}`}
                    desc={claim.reason || "Claim submitted"}
                  />
                ))
              ) : (
                <p className="text-gray-500">No recent claims found.</p>
              )}

              {/* Show upcoming payment if any */}
              {data?.nextPayment && (
                <ActivityItem
                  icon={<CreditCard size={20} />}
                  title="Upcoming Payment"
                  desc={`₹${data.nextPayment.amount} due on ${new Date(
                    data.nextPayment.dueDate
                  ).toLocaleDateString()}`}
                />
              )}

              {/* Show recent policy requests as activity */}
              {data?.recentPolicies?.length > 0 &&
                data.recentPolicies.map((policyItem, idx) => (
                  <ActivityItem
                    key={`activity-policy-${policyItem._id}`}
                    icon={<FileText size={20} />}
                    title={`Policy Request - ${
                      policyItem.policy.type || "N/A"
                    }`}
                    desc={`Status: ${
                      policyItem.status
                    } | Requested on ${new Date(
                      policyItem.createdAt
                    ).toLocaleDateString()}`}
                  />
                ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
