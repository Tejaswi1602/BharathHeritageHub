import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { Users, FileText, CheckCircle, Trash2 } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

export default function AdminDashboard() {
  const { token } = useAuth();
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/users', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, [token]);

  return (
    <DashboardLayout 
      title="Admin Control Center" 
      subtitle="Manage users, content, and platform operations"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stats */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Users', value: users.length, icon: Users, color: 'bg-blue-50 text-blue-600' },
            { label: 'Pending Articles', value: '12', icon: FileText, color: 'bg-orange-50 text-orange-600' },
            { label: 'Verified Sites', value: '45', icon: CheckCircle, color: 'bg-green-50 text-green-600' },
            { label: 'Active Discussions', value: '89', icon: Users, color: 'bg-purple-50 text-purple-600' },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl border border-[#1a1a1a]/5 flex items-center space-x-4">
              <div className={`p-3 rounded-2xl ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-[#1a1a1a]/60">{stat.label}</p>
                <p className="text-2xl font-bold text-[#1a1a1a]">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* User Management */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-[#1a1a1a]/5 overflow-hidden">
          <div className="p-6 border-b border-[#1a1a1a]/5 flex justify-between items-center">
            <h3 className="text-xl font-serif font-bold">User Management</h3>
            <button className="text-sm font-medium text-[#5A5A40] hover:underline">Add User</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-xs uppercase text-[#1a1a1a]/40 font-bold">
                <tr>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium">{user.name}</td>
                    <td className="px-6 py-4 text-[#1a1a1a]/60">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 rounded-full text-[10px] uppercase font-bold bg-gray-100">
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex space-x-2">
                      <button className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div className="bg-[#5A5A40] text-white p-8 rounded-3xl">
            <h3 className="text-xl font-serif font-bold mb-4">Quick Tasks</h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 text-sm">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Review 5 new articles</span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Verify Hampi virtual tour data</span>
              </li>
              <li className="flex items-center space-x-3 text-sm">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span>Update monument database</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
