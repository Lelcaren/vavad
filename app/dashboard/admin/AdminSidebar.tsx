'use client';

interface AdminSidebarProps {
  activeView: string;
  onViewChange: (view: 'overview' | 'users' | 'analytics' | 'audit' | 'settings') => void;
  onClose?: () => void;
}

export default function AdminSidebar({ activeView, onViewChange, onClose }: AdminSidebarProps) {
  const menuItems = [
    { id: 'overview', label: 'Dashboard', icon: 'ri-dashboard-3-fill' },
    { id: 'users', label: 'User Management', icon: 'ri-group-fill' },
    { id: 'analytics', label: 'Analytics', icon: 'ri-bar-chart-box-fill' },
    { id: 'audit', label: 'Audit Trail', icon: 'ri-file-shield-2-fill' },
    { id: 'settings', label: 'System Settings', icon: 'ri-settings-4-fill' },
  ];

  return (
    <div className="w-72 lg:w-72 bg-gradient-to-b from-slate-950 to-slate-900 h-screen shadow-2xl border-r border-slate-700/50">
      {/* Header */}
      <div className="p-4 lg:p-8 border-b border-slate-700/50 bg-gradient-to-r from-teal-600/10 to-blue-600/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
              <i className="ri-admin-fill text-white text-lg lg:text-xl"></i>
            </div>
            <div>
              <h1 className="text-lg lg:text-xl text-white font-bold tracking-tight">VovantSpace</h1>
              <p className="text-xs lg:text-sm text-slate-300 font-medium">Admin Control Center</p>
            </div>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white rounded-lg"
            >
              <i className="ri-close-fill text-xl"></i>
            </button>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 lg:p-6">
        <ul className="space-y-2 lg:space-y-3">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onViewChange(item.id as any)}
                className={`group w-full flex items-center space-x-3 lg:space-x-4 px-4 lg:px-5 py-3 lg:py-4 rounded-xl text-left transition-all duration-300 whitespace-nowrap ${
                  activeView === item.id
                    ? 'bg-gradient-to-r from-teal-500/20 to-teal-400/10 text-teal-300 shadow-lg shadow-teal-500/20 border border-teal-500/30'
                    : 'text-slate-300 hover:bg-slate-800/50 hover:text-white hover:shadow-lg hover:shadow-slate-700/20 hover:translate-x-1'
                }`}
              >
                <div className={`w-8 h-8 lg:w-10 lg:h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
                  activeView === item.id
                    ? 'bg-teal-500/20 text-teal-300'
                    : 'bg-slate-700/50 text-slate-400 group-hover:bg-slate-600 group-hover:text-white'
                }`}>
                  <i className={`${item.icon} text-base lg:text-lg`}></i>
                </div>
                <span className="font-semibold text-sm lg:text-sm tracking-wide">{item.label}</span>
                {activeView === item.id && (
                  <div className="ml-auto w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 w-72 lg:w-72 p-4 lg:p-6 border-t border-slate-700/50 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="flex items-center space-x-3 lg:space-x-4">
          <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center shadow-md">
            <i className="ri-user-star-fill text-white text-xs lg:text-sm"></i>
          </div>
          <div className="flex-1">
            <p className="text-xs lg:text-sm font-semibold text-white">System Admin</p>
            <p className="text-xs text-slate-400">Full Access</p>
          </div>
          <button className="w-8 h-8 lg:w-9 lg:h-9 flex items-center justify-center text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg cursor-pointer transition-all duration-300 hover:shadow-lg">
            <i className="ri-logout-circle-fill text-base lg:text-lg"></i>
          </button>
        </div>
      </div>
    </div>
  );
}