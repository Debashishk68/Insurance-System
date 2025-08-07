import {
  Home,
  Users,
  FileText,
  FileCheck2,
  BarChart2,
  FilePlus,
  LogOut,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Dashboard', icon: <Home size={18} />, path: '/admin' },
  { label: 'Customers', icon: <Users size={18} />, path: '/admin/customers' },
  { label: 'Policies', icon: <FileText size={18} />, path: '/admin/policies' },
  { label: 'Claims', icon: <FileCheck2 size={18} />, path: '/admin/claims' },
  {
    label: 'Add Policies',
    icon: <FilePlus size={18} className="text-green-600" />,
    path: '/admin/add-policy',
  },
  {
    label: 'Customer Insurance',
    icon: <BarChart2 size={18} />,
    path: '/admin/requested-policies',
  },
  {
    label: 'Logout',
    icon: <LogOut size={18} className="text-red-600" />,
    logout: true, // custom flag for click handler
    path:'/logout'
  },
];

const AdminSidebar = () => {
  const location = useLocation();

  return (
    <aside className="w-64 h-screen sticky top-0 bg-white shadow-sm px-6 py-8 flex flex-col justify-between">
      <div>
        <h1 className="text-xl font-bold mb-8">Insurance Co</h1>
        <nav className="space-y-2">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.label}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200 ${
                  active
                    ? 'bg-gray-100 text-black font-semibold'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-black'
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      
    </aside>
  );
};

export default AdminSidebar;
