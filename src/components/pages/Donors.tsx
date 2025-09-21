import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Users, Search, Filter, Phone, Mail, Droplet } from 'lucide-react';

interface Donor {
  _id: string;
  name: string;
  rollNo: string;
  bloodGroup: string;
  age: number;
  phone: string;
  email: string;
  branch: string;
  year: string;
  lastDonation?: string;
  medicalHistory?: string;
}

const Donors: React.FC = () => {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [filteredDonors, setFilteredDonors] = useState<Donor[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [bloodGroupFilter, setBloodGroupFilter] = useState('');
  const [branchFilter, setBranchFilter] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const { token, user } = useAuth();
  const API_BASE_URL = 'http://localhost:5000/api';

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const branches = [
    'Computer Science & Engineering',
    'Information Technology',
    'Electronics & Communication',
    'Mechanical Engineering',
    'Civil Engineering',
    'Electrical Engineering',
    'Chemical Engineering'
  ];

  useEffect(() => {
    fetchDonors();
  }, []);

  useEffect(() => {
    filterDonors();
  }, [donors, searchTerm, bloodGroupFilter, branchFilter]);

  const fetchDonors = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`${API_BASE_URL}/donors/list`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setDonors(data.donors);
      } else {
        setError(data.message || 'Failed to fetch donors');
      }
    } catch (err) {
      console.error('Fetch donors error:', err);
      setError('Failed to load donors');
    } finally {
      setIsLoading(false);
    }
  };

  const filterDonors = () => {
    let filtered = donors.filter(donor =>
      donor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      donor.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      donor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      donor.phone.includes(searchTerm)
    );

    if (bloodGroupFilter) {
      filtered = filtered.filter(donor => donor.bloodGroup === bloodGroupFilter);
    }

    if (branchFilter) {
      filtered = filtered.filter(donor => donor.branch === branchFilter);
    }

    setFilteredDonors(filtered);
  };

  const getBloodGroupColor = (bloodGroup: string) => {
    const colors = {
      'A+': 'bg-red-100 text-red-800',
      'A-': 'bg-red-200 text-red-900',
      'B+': 'bg-blue-100 text-blue-800',
      'B-': 'bg-blue-200 text-blue-900',
      'AB+': 'bg-purple-100 text-purple-800',
      'AB-': 'bg-purple-200 text-purple-900',
      'O+': 'bg-green-100 text-green-800',
      'O-': 'bg-green-200 text-green-900',
    };
    return colors[bloodGroup as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Users className="h-8 w-8 text-red-600" />
            <h1 className="text-3xl font-bold text-gray-900">Blood Donors</h1>
          </div>
          <p className="text-gray-600">
            Find and connect with registered blood donors in our community
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by name, roll number, email, or phone..."
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                />
              </div>
            </div>

            {/* Blood Group Filter */}
            <div className="lg:w-48">
              <select
                value={bloodGroupFilter}
                onChange={(e) => setBloodGroupFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
              >
                <option value="">All Blood Groups</option>
                {bloodGroups.map(group => (
                  <option key={group} value={group}>{group}</option>
                ))}
              </select>
            </div>

            {/* Branch Filter */}
            <div className="lg:w-64">
              <select
                value={branchFilter}
                onChange={(e) => setBranchFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
              >
                <option value="">All Branches</option>
                {branches.map(branch => (
                  <option key={branch} value={branch}>
                    {branch.length > 30 ? branch.substring(0, 30) + '...' : branch}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            Showing {filteredDonors.length} of {donors.length} donors
          </div>
        </div>

        {/* Donors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDonors.map((donor) => (
            <div key={donor._id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{donor.name}</h3>
                    <p className="text-sm text-gray-600">{donor.rollNo}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Droplet className="h-4 w-4 text-red-600" />
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getBloodGroupColor(donor.bloodGroup)}`}>
                      {donor.bloodGroup}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <span className="font-medium">Age:</span>
                    <span>{donor.age} years</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">Branch:</span>
                    <div className="mt-1">{donor.branch}</div>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <span className="font-medium">Year:</span>
                    <span>{donor.year}</span>
                  </div>
                  {donor.lastDonation && (
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span className="font-medium">Last Donation:</span>
                      <span>{new Date(donor.lastDonation).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>

                {/* Contact Info */}
                <div className="border-t pt-4 space-y-2">
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <a
                      href={`tel:${donor.phone}`}
                      className="text-sm text-blue-600 hover:text-blue-700"
                    >
                      {donor.phone}
                    </a>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <a
                      href={`mailto:${donor.email}`}
                      className="text-sm text-blue-600 hover:text-blue-700 break-all"
                    >
                      {donor.email}
                    </a>
                  </div>
                </div>

                {/* Admin Medical History */}
                {user && (user.role === 'normal' || user.role === 'main') && donor.medicalHistory && (
                  <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                    <p className="text-sm font-medium text-yellow-800 mb-1">Medical History:</p>
                    <p className="text-sm text-yellow-700">{donor.medicalHistory}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredDonors.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <Users className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No donors found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {donors.length === 0 
                ? 'No donors have been registered yet.'
                : 'Try adjusting your search or filter criteria.'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Donors;