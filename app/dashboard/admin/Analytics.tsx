
'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { useState } from 'react';

export default function Analytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');

  const userEngagementData = [
    { date: 'Jan 1', sessions: 245, duration: 23, pageViews: 1247 },
    { date: 'Jan 8', sessions: 267, duration: 27, pageViews: 1356 },
    { date: 'Jan 15', sessions: 289, duration: 25, pageViews: 1445 },
    { date: 'Jan 22', sessions: 234, duration: 21, pageViews: 1234 },
    { date: 'Jan 29', sessions: 312, duration: 29, pageViews: 1567 },
    { date: 'Feb 5', sessions: 345, duration: 31, pageViews: 1689 },
    { date: 'Feb 12', sessions: 378, duration: 33, pageViews: 1789 },
  ];

  const rolePerformanceData = [
    { role: 'Mentors', sessions: 1247, satisfaction: 4.8, completion: 92 },
    { role: 'Mentees', sessions: 2156, satisfaction: 4.6, completion: 88 },
    { role: 'Advisors', sessions: 456, satisfaction: 4.9, completion: 95 },
  ];

  const platformUsageData = [
    { feature: 'Session Booking', usage: 85, color: '#14B8A6' },
    { feature: 'Profile Management', usage: 78, color: '#3B82F6' },
    { feature: 'Resource Library', usage: 65, color: '#8B5CF6' },
    { feature: 'Progress Tracking', usage: 72, color: '#F59E0B' },
    { feature: 'Communication Hub', usage: 90, color: '#EF4444' },
  ];

  const geographicData = [
    { region: 'North America', users: 1245, percentage: 43.7 },
    { region: 'Europe', users: 876, percentage: 30.8 },
    { region: 'Asia Pacific', users: 543, percentage: 19.1 },
    { region: 'Others', users: 183, percentage: 6.4 },
  ];

  const kpiData = [
    { title: 'Daily Active Users', value: '1,247', change: '+8.2%', trend: 'up', color: 'from-teal-400 to-teal-600' },
    { title: 'Session Completion Rate', value: '89.4%', change: '+2.1%', trend: 'up', color: 'from-blue-400 to-blue-600' },
    { title: 'Average Session Duration', value: '28 min', change: '+4.7%', trend: 'up', color: 'from-purple-400 to-purple-600' },
    { title: 'User Satisfaction Score', value: '4.7/5', change: '+0.2', trend: 'up', color: 'from-emerald-400 to-emerald-600' },
    { title: 'Monthly Revenue', value: '$47,290', change: '+12.3%', trend: 'up', color: 'from-orange-400 to-orange-600' },
    { title: 'Churn Rate', value: '3.2%', change: '-0.8%', trend: 'down', color: 'from-pink-400 to-pink-600' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Analytics Dashboard</h1>
          <p className="text-slate-300 text-lg">Comprehensive insights into VovantSpace platform performance</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-6 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-sm pr-8 backdrop-blur-sm font-medium"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 3 months</option>
            <option value="1y">Last year</option>
          </select>
          <button className="px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl hover:shadow-lg hover:shadow-teal-500/25 transition-all duration-300 whitespace-nowrap font-semibold">
            <i className="ri-download-cloud-2-fill mr-2"></i>
            Export Data
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kpiData.map((kpi, index) => (
          <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl hover:shadow-2xl hover:shadow-teal-500/10 transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between mb-6">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br ${kpi.color} shadow-lg`}>
                <i className="ri-line-chart-fill text-2xl text-white"></i>
              </div>
              <div className="text-right">
                <p className={`text-sm font-bold px-4 py-2 rounded-xl ${kpi.trend === 'up' ? 'bg-teal-500/20 text-teal-300' : 'bg-red-500/20 text-red-300'}`}>
                  {kpi.change}
                </p>
              </div>
            </div>
            <div>
              <p className="text-slate-400 text-sm font-medium mb-2">{kpi.title}</p>
              <p className="text-4xl font-bold text-white">{kpi.value}</p>
              <div className="flex items-center mt-3">
                <i className={`ri-arrow-${kpi.trend === 'up' ? 'up' : 'down'}-fill text-lg ${kpi.trend === 'up' ? 'text-teal-400' : 'text-red-400'} mr-2`}></i>
                <span className={`text-lg font-semibold ${kpi.trend === 'up' ? 'text-teal-400' : 'text-red-400'}`}>
                  {kpi.trend === 'up' ? 'Trending up' : 'Trending down'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* User Engagement Trends */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl lg:col-span-2">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
            <i className="ri-line-chart-fill text-teal-400 mr-3"></i>
            User Engagement Trends
          </h3>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={userEngagementData}>
              <defs>
                <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#14B8A6" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="colorPageViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
              <XAxis dataKey="date" stroke="#94A3B8" fontSize={14} />
              <YAxis stroke="#94A3B8" fontSize={14} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1E293B', 
                  border: '1px solid #334155', 
                  borderRadius: '12px',
                  color: '#F8FAFC',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.5)'
                }} 
              />
              <Area 
                type="monotone" 
                dataKey="sessions" 
                stackId="1" 
                stroke="#14B8A6" 
                strokeWidth={3}
                fill="url(#colorSessions)" 
              />
              <Area 
                type="monotone" 
                dataKey="pageViews" 
                stackId="1" 
                stroke="#3B82F6" 
                strokeWidth={3}
                fill="url(#colorPageViews)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Role Performance */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
            <i className="ri-bar-chart-box-fill text-teal-400 mr-3"></i>
            Role Performance Metrics
          </h3>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={rolePerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
              <XAxis dataKey="role" stroke="#94A3B8" fontSize={14} />
              <YAxis stroke="#94A3B8" fontSize={14} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1E293B', 
                  border: '1px solid #334155', 
                  borderRadius: '12px',
                  color: '#F8FAFC',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.5)'
                }} 
              />
              <Bar dataKey="sessions" fill="#14B8A6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Platform Feature Usage */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
            <i className="ri-pie-chart-2-fill text-teal-400 mr-3"></i>
            Feature Usage Distribution
          </h3>
          <div className="space-y-6">
            {platformUsageData.map((feature, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl">
                <span className="text-lg font-semibold text-white">{feature.feature}</span>
                <div className="flex items-center space-x-4">
                  <div className="w-32 bg-slate-600/50 rounded-full h-3">
                    <div 
                      className="h-3 rounded-full shadow-md" 
                      style={{ width: `${feature.usage}%`, backgroundColor: feature.color }}
                    ></div>
                  </div>
                  <span className="text-lg font-bold text-white w-12 text-right">{feature.usage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Geographic Distribution & Real-time Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Geographic Distribution */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
            <i className="ri-global-fill text-teal-400 mr-3"></i>
            User Geographic Distribution
          </h3>
          <div className="space-y-6">
            {geographicData.map((region, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl">
                <span className="text-lg font-semibold text-white">{region.region}</span>
                <div className="flex items-center space-x-4">
                  <span className="text-lg text-slate-300">{region.users} users</span>
                  <div className="w-24 bg-slate-600/50 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-teal-500 to-teal-400 h-3 rounded-full shadow-md" 
                      style={{ width: `${region.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-lg font-bold text-white w-12 text-right">{region.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real-time Activity Feed */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-white flex items-center">
              <i className="ri-pulse-fill text-teal-400 mr-3"></i>
              Real-time Activity
            </h3>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-teal-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-teal-400">Live</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-teal-500/10 to-teal-400/5 rounded-xl border border-teal-500/20">
              <i className="ri-user-add-fill text-teal-400 text-xl"></i>
              <div className="flex-1">
                <span className="text-lg font-semibold text-white">New user registration: Sarah M.</span>
                <span className="text-sm text-slate-400 block">2m ago</span>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-500/10 to-blue-400/5 rounded-xl border border-blue-500/20">
              <i className="ri-calendar-check-fill text-blue-400 text-xl"></i>
              <div className="flex-1">
                <span className="text-lg font-semibold text-white">Session completed: Career Planning</span>
                <span className="text-sm text-slate-400 block">5m ago</span>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-purple-500/10 to-purple-400/5 rounded-xl border border-purple-500/20">
              <i className="ri-message-3-fill text-purple-400 text-xl"></i>
              <div className="flex-1">
                <span className="text-lg font-semibold text-white">New feedback submitted</span>
                <span className="text-sm text-slate-400 block">8m ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Analytics Table */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-slate-700/50 bg-gradient-to-r from-slate-800/80 to-slate-700/50">
          <h3 className="text-2xl font-bold text-white flex items-center">
            <i className="ri-table-fill text-teal-400 mr-3"></i>
            Detailed User Analytics
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-700/30">
              <tr className="border-b border-slate-700/50">
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">User Segment</th>
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">Users</th>
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">Sessions</th>
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">Avg Duration</th>
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">Conversion</th>
                <th className="px-8 py-6 text-left text-sm font-bold text-white uppercase tracking-wider">Revenue</th>
              </tr>
            </thead>
            <tbody className="bg-slate-800/30 backdrop-blur-sm divide-y divide-slate-700/50">
              <tr className="hover:bg-slate-700/30 transition-all duration-300">
                <td className="px-8 py-6 text-lg font-bold text-white">New Users</td>
                <td className="px-8 py-6 text-lg text-white">1,247</td>
                <td className="px-8 py-6 text-lg text-white">3,456</td>
                <td className="px-8 py-6 text-lg text-white">24 min</td>
                <td className="px-8 py-6 text-lg text-white">12.4%</td>
                <td className="px-8 py-6 text-lg text-white">$15,670</td>
              </tr>
              <tr className="hover:bg-slate-700/30 transition-all duration-300">
                <td className="px-8 py-6 text-lg font-bold text-white">Returning Users</td>
                <td className="px-8 py-6 text-lg text-white">2,156</td>
                <td className="px-8 py-6 text-lg text-white">8,923</td>
                <td className="px-8 py-6 text-lg text-white">31 min</td>
                <td className="px-8 py-6 text-lg text-white">18.7%</td>
                <td className="px-8 py-6 text-lg text-white">$28,940</td>
              </tr>
              <tr className="hover:bg-slate-700/30 transition-all duration-300">
                <td className="px-8 py-6 text-lg font-bold text-white">Premium Users</td>
                <td className="px-8 py-6 text-lg text-white">444</td>
                <td className="px-8 py-6 text-lg text-white">2,145</td>
                <td className="px-8 py-6 text-lg text-white">42 min</td>
                <td className="px-8 py-6 text-lg text-white">34.2%</td>
                <td className="px-8 py-6 text-lg text-white">$22,680</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}