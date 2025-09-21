import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Crown, Users, Shield, UserCheck, Settings, Bell, FileText } from 'lucide-react';

const SuperAdminDashboard: React.FC = () => {
  const { user } = useAuth();

  const superAdminFeatures = [
    {
      icon: <UserCheck className="h-8 w-8 text-indigo-600" />,
      title: 'Admin Requests',
      description: 'Review and approve admin access requests',
      link: '/superadmin/requests',
      color: 'border-indigo-200 hover:border-indigo-300'
    },
    {
      icon: <Shield className="h-8 w-8 text-purple-600" />,
      title: 'Manage Admins',
      description: 'View and manage all admin accounts',
      link: '/superadmin/admins',
      color: 'border-purple-200 hover:border-purple-300'
    },
    {
      icon: <Settings className="h-8 w-8 text-gray-600" />,
      title: 'System Settings',
      description: 'Configure platform settings and preferences',
      link: '/superadmin/settings',
      color: 'border-gray-200 hover:border-gray-300'
    }
  ];

  const adminFeatures = [
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: 'Manage Donors',
      description: 'Add, edit, and manage blood donor information',
      link: '/admin/donors',
      color: 'border-blue-200 hover:border-blue-300'
    },
    {
      icon: <Bell className="h-8 w-8 text-green-600" />,
      title: 'Manage Notices',
      description: 'Create and manage announcements',
      link: '/admin/notices',
      color: 'border-green-200 hover:border-green-300'
    },
    {
      icon: <FileText className="h-8 w-8 text-purple-600" />,
      title: 'Manage Forms',
      description: 'Create and manage event registration forms',
      link: '/admin/forms',
      color: 'border-purple-200 hover:border-purple-300'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Crown className="h-10 w-10 text-yellow-500" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Super Admin Dashboard</h1>
              <p className="text-gray-600">Welcome back, {user?.name}</p>
            </div>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
            <p className="text-yellow-800">
              You have full administrative access to the platform. Manage admin requests, user accounts, and system settings.
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center">
              <UserCheck className="h-8 w-8 text-indigo-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending Requests</p>
                <p className="text-2xl font-semibold text-gray-900">-</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Admins</p>
                <p className="text-2xl font-semibold text-gray-900">-</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-semibold text-gray-900">-</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center">
              <Settings className="h-8 w-8 text-gray-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">System Health</p>
                <p className="text-2xl font-semibold text-green-600">Good</p>
              </div>
            </div>
          </div>
        </div>

        {/* Super Admin Features */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Super Admin Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {superAdminFeatures.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className={`bg-white p-6 rounded-lg shadow-md border-2 ${feature.color} transition-all hover:shadow-lg group`}
              >
                <div className="flex items-start space-x-4">
                  <div className="group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Admin Features */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Admin Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {adminFeatures.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className={`bg-white p-6 rounded-lg shadow-md border-2 ${feature.color} transition-all hover:shadow-lg group`}
              >
                <div className="flex items-start space-x-4">
                  <div className="group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent System Activity</h2>
            <div className="text-center py-8">
              <Crown className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No recent activity</h3>
              <p className="mt-1 text-sm text-gray-500">
                System activity and admin actions will appear here
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;