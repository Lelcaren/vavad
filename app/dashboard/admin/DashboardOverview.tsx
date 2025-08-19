'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area } from 'recharts';

export default function DashboardOverview() {
  const statsData = [
    { title: 'Total Users', value: '2,847', change: '+12%', icon: 'ri-user-3-fill', color: 'from-teal-400 to-teal-600', bgColor: 'bg-teal-500/10' },
    { title: 'Active Sessions', value: '1,234', change: '+5%', icon: 'ri-pulse-fill', color: 'from-blue-400 to-blue-600', bgColor: 'bg-blue-500/10' },
    { title: 'Projects Created', value: '456', change: '+18%', icon: 'ri-folder-3-fill', color: 'from-purple-400 to-purple-600', bgColor: 'bg-purple-500/10' },
    { title: 'System Uptime', value: '99.9%', change: '+0.1%', icon: 'ri-shield-check-fill', color: 'from-emerald-400 to-emerald-600', bgColor: 'bg-emerald-500/10' },
  ];

  const userGrowthData = [
    { month: 'Jan', users: 1200 },
    { month: 'Feb', users: 1450 },
    { month: 'Mar', users: 1680 },
    { month: 'Apr', users: 1920 },
    { month: 'May', users: 2340 },
    { month: 'Jun', users: 2847 },
  ];

  const roleDistribution = [
    { name: 'Mentees', value: 1425, color: '#14B8A6' },
    { name: 'Mentors', value: 892, color: '#3B82F6' },
    { name: 'Advisors', value: 387, color: '#8B5CF6' },
    { name: 'Admins', value: 143, color: '#F59E0B' },
  ];

  const recentActivities = [
    { user: 'Sarah Johnson', action: 'Created new mentorship session', time: '2 minutes ago', type: 'session', avatar: 'SJ' },
    { user: 'Mike Chen', action: 'Updated profile information', time: '15 minutes ago', type: 'profile', avatar: 'MC' },
    { user: 'Emma Wilson', action: 'Completed career assessment', time: '32 minutes ago', type: 'assessment', avatar: 'EW' },
    { user: 'Alex Rodriguez', action: 'Joined mentorship program', time: '1 hour ago', type: 'program', avatar: 'AR' },
    { user: 'Lisa Thompson', action: 'Scheduled advisor meeting', time: '2 hours ago', type: 'meeting', avatar: 'LT' },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'session': return 'ri-calendar-event-fill';
      case 'profile': return 'ri-user-settings-fill';
      case 'assessment': return 'ri-clipboard-fill';
      case 'program': return 'ri-team-fill';
      case 'meeting': return 'ri-video-chat-fill';
      default: return 'ri-information-fill';
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'session': return 'from-blue-400 to-blue-600';
      case 'profile': return 'from-green-400 to-green-600';
      case 'assessment': return 'from-purple-400 to-purple-600';
      case 'program': return 'from-orange-400 to-orange-600';
      case 'meeting': return 'from-pink-400 to-pink-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-4xl font-bold text-white mb-2">Dashboard Overview</h1>
          <p className="text-slate-300 text-base lg:text-lg">Welcome back! Here's what's happening on VovantSpace today.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          <button className="px-4 lg:px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl hover:shadow-lg hover:shadow-teal-500/25 transition-all duration-300 whitespace-nowrap font-semibold text-sm lg:text-base">
            <i className="ri-download-cloud-2-fill mr-2"></i>
            Export Report
          </button>
          <button className="w-full sm:w-12 h-12 flex items-center justify-center bg-slate-700/50 rounded-xl hover:bg-slate-600 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl">
            <i className="ri-refresh-fill text-slate-300 text-lg"></i>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
        {statsData.map((stat, index) => (
          <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-slate-700/50 shadow-xl hover:shadow-2xl hover:shadow-teal-500/10 transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between mb-4 lg:mb-6">
              <div className={`w-12 h-12 lg:w-16 lg:h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br ${stat.color} shadow-lg`}>
                <i className={`${stat.icon} text-xl lg:text-2xl text-white`}></i>
              </div>
              <div className="text-right">
                <p className={`text-xs lg:text-sm font-medium px-2 lg:px-3 py-1 rounded-full ${stat.bgColor} ${stat.change.startsWith('+') ? 'text-teal-300' : 'text-red-300'}`}>
                  {stat.change}
                </p>
              </div>
            </div>
            <div>
              <p className="text-slate-400 text-xs lg:text-sm font-medium mb-1 lg:mb-2">{stat.title}</p>
              <p className="text-2xl lg:text-3xl font-bold text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
        {/* User Growth Chart */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-slate-700/50 shadow-xl xl:col-span-2">
          <h3 className="text-xl lg:text-2xl font-bold text-white mb-4 lg:mb-6 flex items-center">
            <i className="ri-line-chart-fill text-teal-400 mr-2 lg:mr-3"></i>
            User Growth Trend
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={userGrowthData}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#14B8A6" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
              <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} />
              <YAxis stroke="#94A3B8" fontSize={11} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1E293B', 
                  border: '1px solid #334155', 
                  borderRadius: '12px',
                  color: '#F8FAFC',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                  fontSize: '14px'
                }} 
              />
              <Area 
                type="monotone" 
                dataKey="users" 
                stroke="#14B8A6" 
                strokeWidth={3}
                fill="url(#colorUsers)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Role Distribution */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-slate-700/50 shadow-xl xl:col-span-2">
          <h3 className="text-xl lg:text-2xl font-bold text-white mb-4 lg:mb-6 flex items-center">
            <i className="ri-pie-chart-2-fill text-teal-400 mr-2 lg:mr-3"></i>
            Role Distribution
          </h3>
          <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-8">
            <div className="flex-shrink-0 mb-6 lg:mb-0">
              <ResponsiveContainer width={280} height={280}>
                <PieChart>
                  <Pie
                    data={roleDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {roleDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1E293B', 
                      border: '1px solid #334155', 
                      borderRadius: '12px',
                      color: '#F8FAFC',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                      fontSize: '14px'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-3 lg:gap-4">
              {roleDistribution.map((role, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-slate-700/30 rounded-xl">
                  <div className={`w-3 h-3 lg:w-4 lg:h-4 rounded-full shadow-md`} style={{ backgroundColor: role.color }}></div>
                  <div>
                    <span className="text-sm lg:text-sm font-semibold text-white">{role.name}</span>
                    <p className="text-xs text-slate-300">{role.value} users</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl overflow-hidden">
        <div className="p-6 lg:p-8 border-b border-slate-700/50 bg-gradient-to-r from-slate-800/80 to-slate-700/50">
          <h3 className="text-xl lg:text-2xl font-bold text-white flex items-center">
            <i className="ri-pulse-fill text-teal-400 mr-2 lg:mr-3"></i>
            Recent Platform Activity
            <div className="ml-3 lg:ml-4 w-2 h-2 lg:w-3 lg:h-3 bg-teal-400 rounded-full animate-pulse"></div>
          </h3>
        </div>
        <div className="p-6 lg:p-8">
          <div className="space-y-4 lg:space-y-6">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3 lg:space-x-4 p-3 lg:p-4 bg-slate-700/20 rounded-xl hover:bg-slate-700/40 transition-all duration-300">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl flex items-center justify-center text-white font-bold text-xs lg:text-sm shadow-lg">
                    {activity.avatar}
                  </div>
                </div>
                <div className={`w-8 h-8 lg:w-10 lg:h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${getActivityColor(activity.type)} shadow-md flex-shrink-0`}>
                  <i className={`${getActivityIcon(activity.type)} text-white text-xs lg:text-sm`}></i>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-base lg:text-lg font-semibold text-white mb-1">{activity.user}</p>
                  <p className="text-sm lg:text-base text-slate-300">{activity.action}</p>
                </div>
                <span className="text-xs lg:text-sm text-slate-400 whitespace-nowrap bg-slate-700/50 px-2 lg:px-3 py-1 rounded-lg hidden sm:block">{activity.time}</span>
              </div>
            ))}
          </div>
          <button className="mt-6 lg:mt-8 w-full py-3 lg:py-4 text-teal-400 hover:text-teal-300 font-bold text-base lg:text-lg transition-all duration-300 bg-slate-700/20 hover:bg-slate-700/40 rounded-xl whitespace-nowrap">
            <i className="ri-arrow-down-circle-fill mr-2"></i>
            View All Activities
          </button>
        </div>
      </div>
    </div>
  );
}