
'use client';

import { useState } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'pending';
  lastActive: string;
  joinDate: string;
}

export default function UserManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const users: User[] = [
    { id: '1', name: 'Sarah Johnson', email: 'sarah@example.com', role: 'Mentor', status: 'active', lastActive: '2 hours ago', joinDate: 'Jan 15, 2024' },
    { id: '2', name: 'Mike Chen', email: 'mike@example.com', role: 'Mentee', status: 'active', lastActive: '1 day ago', joinDate: 'Feb 3, 2024' },
    { id: '3', name: 'Emma Wilson', email: 'emma@example.com', role: 'Advisor', status: 'active', lastActive: '3 hours ago', joinDate: 'Jan 28, 2024' },
    { id: '4', name: 'Alex Rodriguez', email: 'alex@example.com', role: 'Mentee', status: 'pending', lastActive: 'Never', joinDate: 'Mar 10, 2024' },
    { id: '5', name: 'Lisa Thompson', email: 'lisa@example.com', role: 'Mentor', status: 'inactive', lastActive: '2 weeks ago', joinDate: 'Dec 8, 2023' },
    { id: '6', name: 'David Park', email: 'david@example.com', role: 'Admin', status: 'active', lastActive: '30 minutes ago', joinDate: 'Nov 20, 2023' },
    { id: '7', name: 'Jessica Brown', email: 'jessica@example.com', role: 'Mentee', status: 'active', lastActive: '5 hours ago', joinDate: 'Feb 14, 2024' },
    { id: '8', name: 'Robert Kim', email: 'robert@example.com', role: 'Mentor', status: 'active', lastActive: '1 hour ago', joinDate: 'Jan 5, 2024' },
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    const matchesStatus = selectedStatus === 'all' || user.status === selectedStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleSelectUser = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSelectAll = () => {
    setSelectedUsers(
      selectedUsers.length === filteredUsers.length 
        ? [] 
        : filteredUsers.map(user => user.id)
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-gradient-to-r from-teal-500/20 to-teal-400/10 text-teal-300 border border-teal-500/30';
      case 'inactive': return 'bg-gradient-to-r from-red-500/20 to-red-400/10 text-red-300 border border-red-500/30';
      case 'pending': return 'bg-gradient-to-r from-yellow-500/20 to-yellow-400/10 text-yellow-300 border border-yellow-500/30';
      default: return 'bg-gradient-to-r from-slate-500/20 to-slate-400/10 text-slate-300 border border-slate-500/30';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Admin': return 'bg-gradient-to-r from-purple-500/20 to-purple-400/10 text-purple-300 border border-purple-500/30';
      case 'Mentor': return 'bg-gradient-to-r from-blue-500/20 to-blue-400/10 text-blue-300 border border-blue-500/30';
      case 'Advisor': return 'bg-gradient-to-r from-emerald-500/20 to-emerald-400/10 text-emerald-300 border border-emerald-500/30';
      case 'Mentee': return 'bg-gradient-to-r from-orange-500/20 to-orange-400/10 text-orange-300 border border-orange-500/30';
      default: return 'bg-gradient-to-r from-slate-500/20 to-slate-400/10 text-slate-300 border border-slate-500/30';
    }
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-4xl font-bold text-white mb-2">User Management</h1>
          <p className="text-slate-300 text-base lg:text-lg">Manage users, roles, and permissions across the platform</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          <button 
            onClick={() => setShowCreateModal(true)}
            className="px-4 lg:px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl hover:shadow-lg hover:shadow-teal-500/25 transition-all duration-300 whitespace-nowrap font-semibold text-sm lg:text-base"
          >
            <i className="ri-user-add-fill mr-2"></i>
            Add User
          </button>
          <button className="px-4 lg:px-6 py-3 bg-slate-700/50 backdrop-blur-sm text-white rounded-xl hover:bg-slate-600 transition-all duration-300 whitespace-nowrap font-semibold border border-slate-600/50 text-sm lg:text-base">
            <i className="ri-download-cloud-2-fill mr-2"></i>
            Export
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 lg:p-6 border border-slate-700/50 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs lg:text-sm font-medium mb-2">Total Users</p>
              <p className="text-2xl lg:text-3xl font-bold text-white">2,847</p>
              <p className="text-teal-400 text-xs lg:text-sm mt-1">+12% this month</p>
            </div>
            <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
              <i className="ri-user-3-fill text-xl lg:text-2xl text-white"></i>
            </div>
          </div>
        </div>
        
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 lg:p-6 border border-slate-700/50 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs lg:text-sm font-medium mb-2">Active Today</p>
              <p className="text-2xl lg:text-3xl font-bold text-white">1,234</p>
              <p className="text-blue-400 text-xs lg:text-sm mt-1">+8% from yesterday</p>
            </div>
            <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <i className="ri-pulse-fill text-xl lg:text-2xl text-white"></i>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 lg:p-6 border border-slate-700/50 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs lg:text-sm font-medium mb-2">New This Week</p>
              <p className="text-2xl lg:text-3xl font-bold text-white">156</p>
              <p className="text-purple-400 text-xs lg:text-sm mt-1">+24% growth</p>
            </div>
            <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <i className="ri-user-star-fill text-xl lg:text-2xl text-white"></i>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 lg:p-6 border border-slate-700/50 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-xs lg:text-sm font-medium mb-2">Pending Approval</p>
              <p className="text-2xl lg:text-3xl font-bold text-white">23</p>
              <p className="text-orange-400 text-xs lg:text-sm mt-1">Needs attention</p>
            </div>
            <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
              <i className="ri-time-fill text-xl lg:text-2xl text-white"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-slate-700/50 shadow-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <div>
            <label className="block text-sm font-semibold text-white mb-3">Search Users</label>
            <div className="relative">
              <i className="ri-search-line absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 text-lg"></i>
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-sm backdrop-blur-sm"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-white mb-3">Role Filter</label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-sm pr-8 backdrop-blur-sm"
            >
              <option value="all">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="Mentor">Mentor</option>
              <option value="Advisor">Advisor</option>
              <option value="Mentee">Mentee</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-3">Status Filter</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-sm pr-8 backdrop-blur-sm"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-3">Bulk Actions</label>
            <select className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-sm pr-8 backdrop-blur-sm">
              <option value="">Select Action</option>
              <option value="activate">Activate Users</option>
              <option value="deactivate">Deactivate Users</option>
              <option value="delete">Delete Users</option>
              <option value="role-change">Change Role</option>
            </select>
          </div>
        </div>
      </div>

      {/* Mobile Cards View */}
      <div className="lg:hidden space-y-4">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl">
          <div className="p-6 border-b border-slate-700/50 bg-gradient-to-r from-slate-800/80 to-slate-700/50">
            <h3 className="text-xl font-bold text-white flex items-center">
              <i className="ri-team-fill text-teal-400 mr-3"></i>
              Users ({filteredUsers.length})
            </h3>
          </div>
          
          <div className="p-6 space-y-4">
            {filteredUsers.slice(0, 5).map((user) => (
              <div key={user.id} className="bg-slate-700/30 rounded-xl p-4 space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-sm">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-white">{user.name}</p>
                    <p className="text-sm text-slate-300">{user.email}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className={`inline-flex px-3 py-1 text-xs font-bold rounded-lg ${getRoleColor(user.role)}`}>
                      {user.role}
                    </span>
                    <span className={`inline-flex px-3 py-1 text-xs font-bold rounded-lg ${getStatusColor(user.status)}`}>
                      {user.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="w-8 h-8 flex items-center justify-center bg-slate-600/50 rounded-lg text-slate-300 hover:text-teal-400 hover:bg-teal-500/20 transition-all duration-300">
                      <i className="ri-edit-fill"></i>
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center bg-slate-600/50 rounded-lg text-slate-300 hover:text-blue-400 hover:bg-blue-500/20 transition-all duration-300">
                      <i className="ri-eye-fill"></i>
                    </button>
                  </div>
                </div>
                
                <div className="text-xs text-slate-400">
                  Last active: {user.lastActive} • Joined: {user.joinDate}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-slate-700/50 bg-gradient-to-r from-slate-800/80 to-slate-700/50">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-white flex items-center">
              <i className="ri-team-fill text-teal-400 mr-3"></i>
              Users ({filteredUsers.length})
            </h3>
            {selectedUsers.length > 0 && (
              <span className="text-lg font-semibold text-teal-400 bg-teal-500/10 px-4 py-2 rounded-xl">
                {selectedUsers.length} user{selectedUsers.length !== 1 ? 's' : ''} selected
              </span>
            )}
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700/30 backdrop-blur-sm">
              <tr className="border-b border-slate-700/50">
                <th className="px-8 py-6 text-left">
                  <input
                    type="checkbox"
                    checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                    onChange={handleSelectAll}
                    className="w-5 h-5 rounded border-slate-600 text-teal-500 focus:ring-teal-500/50 bg-slate-700/50"
                  />
                </th>
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">User</th>
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">Role</th>
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">Status</th>
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">Last Active</th>
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">Join Date</th>
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-slate-800/30 backdrop-blur-sm divide-y divide-slate-700/50">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-700/30 transition-all duration-300 hover:scale-[1.01]">
                  <td className="px-8 py-6">
                    <input
                      type="checkbox"
                      checked={selectedUsers.includes(user.id)}
                      onChange={() => handleSelectUser(user.id)}
                      className="w-5 h-5 rounded border-slate-600 text-teal-500 focus:ring-teal-500/50 bg-slate-700/50"
                    />
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                        <span className="text-white font-bold text-lg">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="text-lg font-bold text-white">{user.name}</p>
                        <p className="text-slate-300">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`inline-flex px-4 py-2 text-sm font-bold rounded-xl ${getRoleColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`inline-flex px-4 py-2 text-sm font-bold rounded-xl ${getStatusColor(user.status)}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-lg text-white">{user.lastActive}</td>
                  <td className="px-8 py-6 text-lg text-white">{user.joinDate}</td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-3">
                      <button className="w-10 h-10 flex items-center justify-center bg-slate-700/50 rounded-xl text-slate-300 hover:text-teal-400 hover:bg-teal-500/20 hover:shadow-lg transition-all duration-300 cursor-pointer">
                        <i className="ri-edit-fill text-lg"></i>
                      </button>
                      <button className="w-10 h-10 flex items-center justify-center bg-slate-700/50 rounded-xl text-slate-300 hover:text-blue-400 hover:bg-blue-500/20 hover:shadow-lg transition-all duration-300 cursor-pointer">
                        <i className="ri-eye-fill text-lg"></i>
                      </button>
                      <button className="w-10 h-10 flex items-center justify-center bg-slate-700/50 rounded-xl text-slate-300 hover:text-red-400 hover:bg-red-500/20 hover:shadow-lg transition-all duration-300 cursor-pointer">
                        <i className="ri-delete-bin-fill text-lg"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-8 border-t border-slate-700/50 flex items-center justify-between bg-slate-800/30">
          <div className="text-lg text-slate-300 font-medium">
            Showing {filteredUsers.length} of {users.length} users
          </div>
          <div className="flex items-center space-x-3">
            <button className="px-6 py-3 border border-slate-600/50 text-slate-300 rounded-xl hover:bg-slate-700/50 hover:text-white transition-all duration-300 font-semibold whitespace-nowrap">
              Previous
            </button>
            <button className="px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl hover:shadow-lg hover:shadow-teal-500/25 transition-all duration-300 font-semibold whitespace-nowrap">
              1
            </button>
            <button className="px-6 py-3 border border-slate-600/50 text-slate-300 rounded-xl hover:bg-slate-700/50 hover:text-white transition-all duration-300 font-semibold whitespace-nowrap">
              2
            </button>
            <button className="px-6 py-3 border border-slate-600/50 text-slate-300 rounded-xl hover:bg-slate-700/50 hover:text-white transition-all duration-300 font-semibold whitespace-nowrap">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Create User Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-slate-800/90 backdrop-blur-sm rounded-2xl p-8 w-full max-w-lg border border-slate-700/50 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white flex items-center">
                <i className="ri-user-add-fill text-teal-400 mr-3"></i>
                Add New User
              </h3>
              <button 
                onClick={() => setShowCreateModal(false)}
                className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-xl cursor-pointer transition-all duration-300"
              >
                <i className="ri-close-fill text-xl"></i>
              </button>
            </div>
            
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-white mb-3">Full Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white backdrop-blur-sm"
                  placeholder="Enter full name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-white mb-3">Email Address</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white backdrop-blur-sm"
                  placeholder="Enter email address"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-white mb-3">Role</label>
                <select className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white pr-8 backdrop-blur-sm">
                  <option value="Mentee">Mentee</option>
                  <option value="Mentor">Mentor</option>
                  <option value="Advisor">Advisor</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              
              <div className="flex items-center space-x-4 pt-6">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-6 py-3 border border-slate-600/50 text-slate-300 rounded-xl hover:bg-slate-700/50 hover:text-white transition-all duration-300 font-semibold whitespace-nowrap"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl hover:shadow-lg hover:shadow-teal-500/25 transition-all duration-300 font-semibold whitespace-nowrap"
                >
                  Create User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
