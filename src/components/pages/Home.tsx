import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Heart, Users, Bell, FileText, Shield, Calendar, Droplet } from 'lucide-react';

const Home: React.FC = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: <Users className="h-8 w-8 text-red-600" />,
      title: 'Donor Management',
      description: 'View and manage blood donor information with comprehensive profiles',
      link: '/donors'
    },
    {
      icon: <Bell className="h-8 w-8 text-blue-600" />,
      title: 'Notices & Announcements',
      description: 'Stay updated with latest news and announcements from NSS',
      link: '/notices'
    },
    {
      icon: <FileText className="h-8 w-8 text-green-600" />,
      title: 'Event Forms',
      description: 'Access Google Forms for upcoming blood donation events',
      link: '/forms'
    }
  ];

  const adminFeatures = [
    {
      icon: <Shield className="h-8 w-8 text-purple-600" />,
      title: 'Admin Dashboard',
      description: 'Complete control panel for managing system resources',
      link: '/admin-dashboard'
    }
  ];

  const superAdminFeatures = [
    {
      icon: <Shield className="h-8 w-8 text-indigo-600" />,
      title: 'Super Admin Panel',
      description: 'Ultimate control with admin request management',
      link: '/superadmin-dashboard'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-red-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white p-4 rounded-full shadow-lg">
                <Heart className="h-16 w-16 text-red-600" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              MMMUT NSS
              <span className="block text-red-600">Blood Donation Camp</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Join us in our noble mission to save lives through blood donation. Together, we can make a difference in our community and help those in need.
            </p>
            
            {!user ? (
              <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/signup"
                  className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors shadow-lg"
                >
                  Join as Volunteer
                </Link>
                <Link
                  to="/admin-request"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors shadow-lg"
                >
                  Request Admin Access
                </Link>
              </div>
            ) : (
              <div className="bg-white p-6 rounded-lg shadow-lg inline-block">
                <p className="text-gray-700 mb-2">Welcome back,</p>
                <p className="text-2xl font-bold text-gray-900">{user.name}</p>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full capitalize">
                  {user.role}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Making a Difference</h2>
            <p className="text-gray-600">Our impact in the community through blood donation drives</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'Lives Saved', icon: <Heart className="h-6 w-6" /> },
              { number: '1200+', label: 'Registered Donors', icon: <Users className="h-6 w-6" /> },
              { number: '50+', label: 'Donation Camps', icon: <Calendar className="h-6 w-6" /> },
              { number: '750+', label: 'Units Collected', icon: <Droplet className="h-6 w-6" /> }
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="flex justify-center text-red-600 mb-3">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Platform Features</h2>
            <p className="text-gray-600">Everything you need to participate in our blood donation community</p>
          </div>
          
          {/* User Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow group"
              >
                <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-center">{feature.description}</p>
              </Link>
            ))}
          </div>

          {/* Admin Features */}
          {user && (user.role === 'normal' || user.role === 'main') && (
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Admin Tools</h3>
              <div className="grid grid-cols-1 md:grid-cols-1 gap-8 max-w-md mx-auto">
                {adminFeatures.map((feature, index) => (
                  <Link
                    key={index}
                    to={feature.link}
                    className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow group border-l-4 border-purple-600"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="group-hover:scale-110 transition-transform">
                        {feature.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600">{feature.description}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Super Admin Features */}
          {user && user.role === 'main' && (
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Super Admin Tools</h3>
              <div className="grid grid-cols-1 md:grid-cols-1 gap-8 max-w-md mx-auto">
                {superAdminFeatures.map((feature, index) => (
                  <Link
                    key={index}
                    to={feature.link}
                    className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow group border-l-4 border-indigo-600"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="group-hover:scale-110 transition-transform">
                        {feature.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600">{feature.description}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Save Lives?</h2>
            <p className="text-red-100 text-lg mb-8 max-w-2xl mx-auto">
              Every donation counts. Join our community of heroes and help save lives in your area.
            </p>
            {!user && (
              <Link
                to="/signup"
                className="bg-white hover:bg-gray-100 text-red-600 px-8 py-3 rounded-lg font-semibold text-lg transition-colors shadow-lg"
              >
                Get Started Today
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;