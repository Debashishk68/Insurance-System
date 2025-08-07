import React from 'react'
import AdminSidebar from '../../components/AdminSidebar';
import ClaimTable from '../../components/ClaimTable';

const AdminClaim = () => {
   return (
    <div className="flex">
      <AdminSidebar />
      <main className="flex-1 bg-gray-50 min-h-screen">
        <ClaimTable />
      </main>
    </div>
  );
}

export default AdminClaim