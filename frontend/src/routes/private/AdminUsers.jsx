import AdminSidebar from '../../components/AdminSidebar';
import UserTable from '../../components/UserTable';

const AdminUsers = () => {
  return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 bg-gray-50 min-h-screen">
        <UserTable />
      </main>
    </div>
  );
};

export default AdminUsers;
