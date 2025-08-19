
'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
      <div className="text-center space-y-8 p-8">
        <div className="space-y-4">
          <div className="w-20 h-20 bg-teal-500 rounded-xl flex items-center justify-center mx-auto">
            <i className="ri-admin-line text-white text-3xl"></i>
          </div>
          <h1 className="text-4xl text-white font-semibold">VovantSpace</h1>
          <p className="text-xl text-slate-300 max-w-md mx-auto">
            Professional mentorship and career development platform with comprehensive admin control.
          </p>
        </div>

        <div className="space-y-4">
          <Link 
            href="/dashboard/admin"
            className="inline-flex items-center space-x-3 bg-teal-500 text-white px-8 py-4 rounded-xl hover:bg-teal-600 transition-colors font-medium whitespace-nowrap"
          >
            <i className="ri-dashboard-line text-xl"></i>
            <span>Access Admin Dashboard</span>
          </Link>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto mt-8">
            <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg text-center">
              <i className="ri-group-line text-2xl text-teal-400 mb-3"></i>
              <h3 className="font-medium text-white mb-2">User Management</h3>
              <p className="text-sm text-slate-400">Manage users, roles, and permissions</p>
            </div>
            
            <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg text-center">
              <i className="ri-bar-chart-line text-2xl text-blue-400 mb-3"></i>
              <h3 className="font-medium text-white mb-2">Analytics</h3>
              <p className="text-sm text-slate-400">Real-time insights and reporting</p>
            </div>
            
            <div className="bg-slate-800 border border-slate-700 p-6 rounded-lg text-center">
              <i className="ri-shield-check-line text-2xl text-purple-400 mb-3"></i>
              <h3 className="font-medium text-white mb-2">Security</h3>
              <p className="text-sm text-slate-400">Audit trails and system monitoring</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
