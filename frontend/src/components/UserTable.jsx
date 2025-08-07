import { useUsers } from "../hooks/useDashboard";

const Badge = ({ label, variant }) => {
  const colors = {
    Administrator: "bg-purple-100 text-purple-700",
    Manager: "bg-blue-100 text-blue-700",
    User: "bg-gray-100 text-gray-700",
    Active: "bg-green-100 text-green-700",
    Inactive: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${colors[variant] || "bg-gray-200 text-gray-700"}`}
    >
      {label}
    </span>
  );
};

const UserTable = () => {
  const { data, isLoading, isError, error } = useUsers();

  if (isLoading) return <p className="p-6">Loading users...</p>;
  if (isError) return <p className="p-6 text-red-500">Error: {error.message}</p>;

  const users = data?.users || [];

  return (
    <div className="p-6 sm:p-10">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Users</h1>
        <p className="text-gray-500 text-sm">Manage user accounts and permissions</p>
      </div>

      

      <div className="overflow-x-auto rounded-lg shadow-sm bg-white border border-gray-200">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-600">
            <tr>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">Email</th>
              <th className="px-6 py-3 text-left">Role</th>
              <th className="px-6 py-3 text-left">Status</th>
              {/* <th className="px-6 py-3 text-right">Actions</th> */}
            </tr>
          </thead>
          <tbody className="divide-y text-gray-800">
            {users.map((user, index) => (
              <tr key={user._id || index} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap font-medium">{user.name}</td>
                <td className="px-6 py-4 text-blue-600">{user.email}</td>
                <td className="px-6 py-4">
                  <Badge label={user.role || "User"} variant={user.role || "User"} />
                </td>
                <td className="px-6 py-4">
                  <Badge label={user.status || "Active"} variant={user.status || "Active"} />
                </td>
                <td className="px-6 py-4 text-right">
                  {/* <button className="text-blue-600 hover:text-blue-800 font-medium text-sm transition">
                    View
                  </button> */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserTable;
