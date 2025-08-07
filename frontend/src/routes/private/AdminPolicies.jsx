import AdminSidebar from '../../components/AdminSidebar';
import PolicyTable from '../../components/PolicyTable';

const AdminPolicies = () => {
  return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 bg-gray-50 min-h-screen">
        <PolicyTable />
      </main>
    </div>
  );
};

export default AdminPolicies;
