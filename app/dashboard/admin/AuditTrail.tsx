
'use client';

import { useState } from 'react';

interface AuditLog {
  id: string;
  action: string;
  user: string;
  target: string;
  timestamp: string;
  ipAddress: string;
  userAgent: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export default function AuditTrail() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAction, setSelectedAction] = useState('all');
  const [selectedSeverity, setSelectedSeverity] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState('7d');

  const auditLogs: AuditLog[] = [
    { 
      id: '1', 
      action: 'User Created', 
      user: 'Admin User', 
      target: 'sarah@example.com', 
      timestamp: '2024-03-15 14:32:01', 
      ipAddress: '192.168.1.105',
      userAgent: 'Chrome/120.0.0.0',
      severity: 'low' 
    },
    { 
      id: '2', 
      action: 'Role Modified', 
      user: 'Admin User', 
      target: 'mike@example.com', 
      timestamp: '2024-03-15 13:45:22', 
      ipAddress: '192.168.1.105',
      userAgent: 'Chrome/120.0.0.0',
      severity: 'medium' 
    },
    { 
      id: '3', 
      action: 'User Deleted', 
      user: 'System Admin', 
      target: 'inactive@example.com', 
      timestamp: '2024-03-15 12:18:33', 
      ipAddress: '10.0.0.15',
      userAgent: 'Firefox/121.0',
      severity: 'high' 
    },
    { 
      id: '4', 
      action: 'Login Failed', 
      user: 'Unknown', 
      target: 'admin@vovantspace.com', 
      timestamp: '2024-03-15 11:25:44', 
      ipAddress: '203.0.113.45',
      userAgent: 'Bot/1.0',
      severity: 'critical' 
    },
    { 
      id: '5', 
      action: 'Password Changed', 
      user: 'Emma Wilson', 
      target: 'emma@example.com', 
      timestamp: '2024-03-15 10:30:15', 
      ipAddress: '192.168.1.88',
      userAgent: 'Safari/17.2',
      severity: 'low' 
    },
    { 
      id: '6', 
      action: 'System Settings Modified', 
      user: 'Admin User', 
      target: 'SMTP Configuration', 
      timestamp: '2024-03-15 09:15:28', 
      ipAddress: '192.168.1.105',
      userAgent: 'Chrome/120.0.0.0',
      severity: 'medium' 
    },
    { 
      id: '7', 
      action: 'Data Export', 
      user: 'Data Analyst', 
      target: 'User Analytics Report', 
      timestamp: '2024-03-15 08:42:17', 
      ipAddress: '192.168.1.92',
      userAgent: 'Chrome/120.0.0.0',
      severity: 'low' 
    },
    { 
      id: '8', 
      action: 'Session Terminated', 
      user: 'Security System', 
      target: 'suspicious@example.com', 
      timestamp: '2024-03-14 23:58:03', 
      ipAddress: '198.51.100.22',
      userAgent: 'Unknown',
      severity: 'high' 
    },
  ];

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.target.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAction = selectedAction === 'all' || log.action.includes(selectedAction);
    const matchesSeverity = selectedSeverity === 'all' || log.severity === selectedSeverity;
    
    return matchesSearch && matchesAction && matchesSeverity;
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-gradient-to-r from-teal-500/20 to-teal-400/10 text-teal-300 border border-teal-500/30';
      case 'medium': return 'bg-gradient-to-r from-yellow-500/20 to-yellow-400/10 text-yellow-300 border border-yellow-500/30';
      case 'high': return 'bg-gradient-to-r from-orange-500/20 to-orange-400/10 text-orange-300 border border-orange-500/30';
      case 'critical': return 'bg-gradient-to-r from-red-500/20 to-red-400/10 text-red-300 border border-red-500/30';
      default: return 'bg-gradient-to-r from-slate-500/20 to-slate-400/10 text-slate-300 border border-slate-500/30';
    }
  };

  const getActionIcon = (action: string) => {
    if (action.includes('Created')) return 'ri-user-add-fill';
    if (action.includes('Deleted')) return 'ri-user-unfollow-fill';
    if (action.includes('Modified') || action.includes('Changed')) return 'ri-edit-fill';
    if (action.includes('Login')) return 'ri-login-circle-fill';
    if (action.includes('Export')) return 'ri-download-fill';
    if (action.includes('Terminated')) return 'ri-shut-down-fill';
    return 'ri-information-fill';
  };

  const getActionColor = (action: string) => {
    if (action.includes('Created')) return 'from-teal-400 to-teal-600';
    if (action.includes('Deleted')) return 'from-red-400 to-red-600';
    if (action.includes('Modified') || action.includes('Changed')) return 'from-blue-400 to-blue-600';
    if (action.includes('Login')) return 'from-purple-400 to-purple-600';
    if (action.includes('Export')) return 'from-emerald-400 to-emerald-600';
    if (action.includes('Terminated')) return 'from-orange-400 to-orange-600';
    return 'from-slate-400 to-slate-600';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Audit Trail</h1>
          <p className="text-slate-300 text-lg">Monitor and track all administrative actions and security events</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-6 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-sm pr-8 backdrop-blur-sm font-medium"
          >
            <option value="1d">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 3 months</option>
          </select>
          <button className="px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl hover:shadow-lg hover:shadow-teal-500/25 transition-all duration-300 whitespace-nowrap font-semibold">
            <i className="ri-download-cloud-2-fill mr-2"></i>
            Export Logs
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-2">Total Events Today</p>
              <p className="text-3xl font-bold text-white">143</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
              <i className="ri-file-list-fill text-2xl text-white"></i>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-2">Critical Events</p>
              <p className="text-3xl font-bold text-white">3</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-red-400 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
              <i className="ri-alert-fill text-2xl text-white"></i>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-2">Failed Logins</p>
              <p className="text-3xl font-bold text-white">12</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
              <i className="ri-shield-cross-fill text-2xl text-white"></i>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium mb-2">Admin Actions</p>
              <p className="text-3xl font-bold text-white">28</p>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <i className="ri-admin-fill text-2xl text-white"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <label className="block text-sm font-semibold text-white mb-3">Search Logs</label>
            <div className="relative">
              <i className="ri-search-line absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 text-lg"></i>
              <input
                type="text"
                placeholder="Search actions, users, targets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white backdrop-blur-sm"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-white mb-3">Action Type</label>
            <select
              value={selectedAction}
              onChange={(e) => setSelectedAction(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white pr-8 backdrop-blur-sm"
            >
              <option value="all">All Actions</option>
              <option value="Created">User Created</option>
              <option value="Modified">Modified</option>
              <option value="Deleted">Deleted</option>
              <option value="Login">Login Events</option>
              <option value="Export">Data Export</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-3">Severity Level</label>
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white pr-8 backdrop-blur-sm"
            >
              <option value="all">All Levels</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-3">Quick Filters</label>
            <select className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white pr-8 backdrop-blur-sm">
              <option value="all">All Events</option>
              <option value="security">Security Events</option>
              <option value="admin">Admin Actions</option>
              <option value="failed">Failed Attempts</option>
            </select>
          </div>
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-slate-700/50 bg-gradient-to-r from-slate-800/80 to-slate-700/50">
          <h3 className="text-2xl font-bold text-white flex items-center">
            <i className="ri-shield-check-fill text-teal-400 mr-3"></i>
            Audit Logs ({filteredLogs.length})
          </h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700/30">
              <tr className="border-b border-slate-700/50">
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">Action</th>
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">User</th>
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">Target</th>
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">Timestamp</th>
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">IP Address</th>
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">Severity</th>
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">Details</th>
              </tr>
            </thead>
            <tbody className="bg-slate-800/30 backdrop-blur-sm divide-y divide-slate-700/50">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-700/30 transition-all duration-300">
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${getActionColor(log.action)} rounded-xl flex items-center justify-center shadow-lg`}>
                        <i className={`${getActionIcon(log.action)} text-white text-lg`}></i>
                      </div>
                      <span className="text-lg font-bold text-white">{log.action}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-lg text-white">{log.user}</td>
                  <td className="px-8 py-6 text-lg text-white">{log.target}</td>
                  <td className="px-8 py-6 text-lg text-white">{log.timestamp}</td>
                  <td className="px-8 py-6 text-lg font-mono text-white">{log.ipAddress}</td>
                  <td className="px-8 py-6">
                    <span className={`inline-flex px-4 py-2 text-sm font-bold rounded-xl ${getSeverityColor(log.severity)}`}>
                      {log.severity}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <button className="w-10 h-10 flex items-center justify-center bg-slate-700/50 rounded-xl text-slate-300 hover:text-teal-400 hover:bg-teal-500/20 hover:shadow-lg transition-all duration-300 cursor-pointer">
                      <i className="ri-information-fill text-lg"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-8 border-t border-slate-700/50 flex items-center justify-between bg-slate-800/30">
          <div className="text-lg text-slate-300 font-medium">
            Showing {filteredLogs.length} of {auditLogs.length} log entries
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

      {/* Real-time Activity Feed */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-white flex items-center">
            <i className="ri-pulse-fill text-teal-400 mr-3"></i>
            Live Activity Monitor
          </h3>
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-teal-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-teal-400">Real-time</span>
          </div>
        </div>
        <div className="space-y-4">
          <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-teal-500/10 to-teal-400/5 rounded-xl border border-teal-500/20">
            <i className="ri-user-add-fill text-teal-400 text-xl"></i>
            <div className="flex-1">
              <span className="text-lg font-semibold text-white">New user registered: john.doe@example.com</span>
              <span className="text-sm text-slate-400 ml-4">Just now</span>
            </div>
          </div>
          <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-500/10 to-blue-400/5 rounded-xl border border-blue-500/20">
            <i className="ri-login-circle-fill text-blue-400 text-xl"></i>
            <div className="flex-1">
              <span className="text-lg font-semibold text-white">Admin login: System Admin from 192.168.1.105</span>
              <span className="text-sm text-slate-400 ml-4">2 minutes ago</span>
            </div>
          </div>
          <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-yellow-500/10 to-yellow-400/5 rounded-xl border border-yellow-500/20">
            <i className="ri-edit-fill text-yellow-400 text-xl"></i>
            <div className="flex-1">
              <span className="text-lg font-semibold text-white">User role modified: sarah@example.com promoted to Mentor</span>
              <span className="text-sm text-slate-400 ml-4">5 minutes ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}