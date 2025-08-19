
'use client';

import { useState } from 'react';

export default function SystemSettings() {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({
    siteName: 'VovantSpace',
    siteDescription: 'Professional mentorship and career development platform',
    maintenanceMode: false,
    registrationEnabled: true,
    emailNotifications: true,
    sessionTimeout: 30,
    maxFileSize: 10,
    backupFrequency: 'daily'
  });

  const tabs = [
    { id: 'general', label: 'General', icon: 'ri-settings-4-fill' },
    { id: 'security', label: 'Security', icon: 'ri-shield-check-fill' },
    { id: 'notifications', label: 'Notifications', icon: 'ri-notification-3-fill' },
    { id: 'backup', label: 'Backup & Recovery', icon: 'ri-database-2-fill' },
    { id: 'integrations', label: 'Integrations', icon: 'ri-plug-2-fill' }
  ];

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const renderGeneralSettings = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className="block text-lg font-semibold text-white mb-4">Site Name</label>
          <input
            type="text"
            value={settings.siteName}
            onChange={(e) => handleSettingChange('siteName', e.target.value)}
            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-lg backdrop-blur-sm"
          />
        </div>
        
        <div>
          <label className="block text-lg font-semibold text-white mb-4">Session Timeout (minutes)</label>
          <input
            type="number"
            value={settings.sessionTimeout}
            onChange={(e) => handleSettingChange('sessionTimeout', parseInt(e.target.value))}
            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-lg backdrop-blur-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-lg font-semibold text-white mb-4">Site Description</label>
        <textarea
          value={settings.siteDescription}
          onChange={(e) => handleSettingChange('siteDescription', e.target.value)}
          rows={4}
          maxLength={500}
          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-lg backdrop-blur-sm"
        />
        <p className="text-sm text-slate-400 mt-2 font-medium">{settings.siteDescription.length}/500 characters</p>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between p-6 bg-slate-700/30 rounded-xl border border-slate-600/30">
          <div>
            <h4 className="text-lg font-bold text-white mb-2">Maintenance Mode</h4>
            <p className="text-slate-300">Temporarily disable user access for maintenance</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.maintenanceMode}
              onChange={(e) => handleSettingChange('maintenanceMode', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-14 h-8 bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-teal-300/20 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-7 after:w-7 after:transition-all peer-checked:bg-teal-500"></div>
          </label>
        </div>

        <div className="flex items-center justify-between p-6 bg-slate-700/30 rounded-xl border border-slate-600/30">
          <div>
            <h4 className="text-lg font-bold text-white mb-2">User Registration</h4>
            <p className="text-slate-300">Allow new users to register accounts</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.registrationEnabled}
              onChange={(e) => handleSettingChange('registrationEnabled', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-14 h-8 bg-slate-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-teal-300/20 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-7 after:w-7 after:transition-all peer-checked:bg-teal-500"></div>
          </label>
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-yellow-500/10 to-yellow-400/5 border border-yellow-500/20 rounded-xl p-6">
        <div className="flex">
          <i className="ri-warning-fill text-yellow-400 mr-4 mt-1 text-xl"></i>
          <div>
            <h4 className="text-lg font-bold text-yellow-300 mb-2">Security Notice</h4>
            <p className="text-yellow-200/80">Changes to security settings will affect all users immediately.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h4 className="text-2xl font-bold text-white flex items-center">
            <i className="ri-lock-password-fill text-teal-400 mr-3"></i>
            Password Policy
          </h4>
          
          <div>
            <label className="block text-lg font-semibold text-white mb-4">Minimum Password Length</label>
            <select className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-lg pr-8 backdrop-blur-sm">
              <option value="8">8 characters</option>
              <option value="10">10 characters</option>
              <option value="12">12 characters</option>
            </select>
          </div>

          <div className="space-y-4">
            <label className="flex items-center p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-600 text-teal-500 focus:ring-teal-500/50 bg-slate-700/50 mr-4" />
              <span className="text-lg text-white font-medium">Require uppercase letters</span>
            </label>
            <label className="flex items-center p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-600 text-teal-500 focus:ring-teal-500/50 bg-slate-700/50 mr-4" />
              <span className="text-lg text-white font-medium">Require lowercase letters</span>
            </label>
            <label className="flex items-center p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-600 text-teal-500 focus:ring-teal-500/50 bg-slate-700/50 mr-4" />
              <span className="text-lg text-white font-medium">Require numbers</span>
            </label>
            <label className="flex items-center p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 cursor-pointer">
              <input type="checkbox" className="w-5 h-5 rounded border-slate-600 text-teal-500 focus:ring-teal-500/50 bg-slate-700/50 mr-4" />
              <span className="text-lg text-white font-medium">Require special characters</span>
            </label>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-2xl font-bold text-white flex items-center">
            <i className="ri-shield-user-fill text-teal-400 mr-3"></i>
            Login Security
          </h4>
          
          <div>
            <label className="block text-lg font-semibold text-white mb-4">Max Login Attempts</label>
            <select className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-lg pr-8 backdrop-blur-sm">
              <option value="3">3 attempts</option>
              <option value="5">5 attempts</option>
              <option value="10">10 attempts</option>
            </select>
          </div>

          <div>
            <label className="block text-lg font-semibold text-white mb-4">Account Lockout Duration</label>
            <select className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-lg pr-8 backdrop-blur-sm">
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="60">1 hour</option>
            </select>
          </div>

          <label className="flex items-center p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-600 text-teal-500 focus:ring-teal-500/50 bg-slate-700/50 mr-4" />
            <span className="text-lg text-white font-medium">Enable two-factor authentication</span>
          </label>
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h4 className="text-2xl font-bold text-white flex items-center">
            <i className="ri-mail-settings-fill text-teal-400 mr-3"></i>
            Email Notifications
          </h4>
          
          <div className="space-y-4">
            <label className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 cursor-pointer">
              <span className="text-lg text-white font-medium">New user registrations</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-600 text-teal-500 focus:ring-teal-500/50 bg-slate-700/50" />
            </label>
            <label className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 cursor-pointer">
              <span className="text-lg text-white font-medium">Session completions</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-600 text-teal-500 focus:ring-teal-500/50 bg-slate-700/50" />
            </label>
            <label className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 cursor-pointer">
              <span className="text-lg text-white font-medium">System alerts</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-600 text-teal-500 focus:ring-teal-500/50 bg-slate-700/50" />
            </label>
            <label className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 cursor-pointer">
              <span className="text-lg text-white font-medium">Weekly reports</span>
              <input type="checkbox" className="w-5 h-5 rounded border-slate-600 text-teal-500 focus:ring-teal-500/50 bg-slate-700/50" />
            </label>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-2xl font-bold text-white flex items-center">
            <i className="ri-notification-badge-fill text-teal-400 mr-3"></i>
            Push Notifications
          </h4>
          
          <div className="space-y-4">
            <label className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 cursor-pointer">
              <span className="text-lg text-white font-medium">Real-time alerts</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-600 text-teal-500 focus:ring-teal-500/50 bg-slate-700/50" />
            </label>
            <label className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 cursor-pointer">
              <span className="text-lg text-white font-medium">Maintenance updates</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-600 text-teal-500 focus:ring-teal-500/50 bg-slate-700/50" />
            </label>
            <label className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 cursor-pointer">
              <span className="text-lg text-white font-medium">Security events</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-600 text-teal-500 focus:ring-teal-500/50 bg-slate-700/50" />
            </label>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-2xl font-bold text-white mb-6 flex items-center">
          <i className="ri-send-plane-2-fill text-teal-400 mr-3"></i>
          SMTP Configuration
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-lg font-semibold text-white mb-4">SMTP Server</label>
            <input
              type="text"
              placeholder="smtp.example.com"
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-lg backdrop-blur-sm"
            />
          </div>
          <div>
            <label className="block text-lg font-semibold text-white mb-4">Port</label>
            <input
              type="number"
              placeholder="587"
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-lg backdrop-blur-sm"
            />
          </div>
          <div>
            <label className="block text-lg font-semibold text-white mb-4">Username</label>
            <input
              type="text"
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-lg backdrop-blur-sm"
            />
          </div>
          <div>
            <label className="block text-lg font-semibold text-white mb-4">Password</label>
            <input
              type="password"
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-lg backdrop-blur-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderBackupSettings = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h4 className="text-2xl font-bold text-white flex items-center">
            <i className="ri-database-2-fill text-teal-400 mr-3"></i>
            Backup Configuration
          </h4>
          
          <div>
            <label className="block text-lg font-semibold text-white mb-4">Backup Frequency</label>
            <select
              value={settings.backupFrequency}
              onChange={(e) => handleSettingChange('backupFrequency', e.target.value)}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-lg pr-8 backdrop-blur-sm"
            >
              <option value="hourly">Hourly</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>

          <div>
            <label className="block text-lg font-semibold text-white mb-4">Retention Period</label>
            <select className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 text-white text-lg pr-8 backdrop-blur-sm">
              <option value="7">7 days</option>
              <option value="30">30 days</option>
              <option value="90">90 days</option>
              <option value="365">1 year</option>
            </select>
          </div>

          <button className="w-full bg-gradient-to-r from-teal-500 to-teal-600 text-white py-4 rounded-xl hover:shadow-lg hover:shadow-teal-500/25 transition-all duration-300 whitespace-nowrap font-semibold text-lg">
            <i className="ri-download-cloud-2-fill mr-3"></i>
            Create Manual Backup
          </button>
        </div>

        <div className="space-y-6">
          <h4 className="text-2xl font-bold text-white flex items-center">
            <i className="ri-history-fill text-teal-400 mr-3"></i>
            Recent Backups
          </h4>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-6 bg-slate-700/30 border border-slate-600/30 rounded-xl">
              <div>
                <p className="text-lg font-bold text-white mb-1">Daily Backup #2024-03-15</p>
                <p className="text-slate-300">March 15, 2024 at 2:00 AM</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm bg-gradient-to-r from-teal-500/20 to-teal-400/10 text-teal-300 px-3 py-1 rounded-xl font-semibold border border-teal-500/30">Success</span>
                <button className="w-10 h-10 flex items-center justify-center bg-slate-600/50 rounded-xl text-slate-300 hover:text-teal-400 hover:bg-teal-500/20 transition-all duration-300 cursor-pointer">
                  <i className="ri-download-fill"></i>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between p-6 bg-slate-700/30 border border-slate-600/30 rounded-xl">
              <div>
                <p className="text-lg font-bold text-white mb-1">Daily Backup #2024-03-14</p>
                <p className="text-slate-300">March 14, 2024 at 2:00 AM</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm bg-gradient-to-r from-teal-500/20 to-teal-400/10 text-teal-300 px-3 py-1 rounded-xl font-semibold border border-teal-500/30">Success</span>
                <button className="w-10 h-10 flex items-center justify-center bg-slate-600/50 rounded-xl text-slate-300 hover:text-teal-400 hover:bg-teal-500/20 transition-all duration-300 cursor-pointer">
                  <i className="ri-download-fill"></i>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between p-6 bg-slate-700/30 border border-slate-600/30 rounded-xl">
              <div>
                <p className="text-lg font-bold text-white mb-1">Daily Backup #2024-03-13</p>
                <p className="text-slate-300">March 13, 2024 at 2:00 AM</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm bg-gradient-to-r from-red-500/20 to-red-400/10 text-red-300 px-3 py-1 rounded-xl font-semibold border border-red-500/30">Failed</span>
                <button className="w-10 h-10 flex items-center justify-center bg-slate-600/50 rounded-xl text-slate-300 hover:text-red-400 hover:bg-red-500/20 transition-all duration-300 cursor-pointer">
                  <i className="ri-information-fill"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderIntegrationsSettings = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-700/30 border border-slate-600/30 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <i className="ri-mail-fill text-white text-2xl"></i>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">Email Service</h4>
                <p className="text-slate-300">SendGrid Integration</p>
              </div>
            </div>
            <span className="text-sm bg-gradient-to-r from-teal-500/20 to-teal-400/10 text-teal-300 px-4 py-2 rounded-xl font-semibold border border-teal-500/30">Connected</span>
          </div>
          <button className="w-full border border-slate-600/50 text-white py-3 rounded-xl hover:bg-slate-600/50 transition-all duration-300 font-semibold whitespace-nowrap">
            Configure Settings
          </button>
        </div>

        <div className="bg-slate-700/30 border border-slate-600/30 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <i className="ri-calendar-fill text-white text-2xl"></i>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">Calendar</h4>
                <p className="text-slate-300">Google Calendar</p>
              </div>
            </div>
            <span className="text-sm bg-gradient-to-r from-slate-500/20 to-slate-400/10 text-slate-300 px-4 py-2 rounded-xl font-semibold border border-slate-500/30">Not Connected</span>
          </div>
          <button className="w-full bg-gradient-to-r from-teal-500 to-teal-600 text-white py-3 rounded-xl hover:shadow-lg hover:shadow-teal-500/25 transition-all duration-300 font-semibold whitespace-nowrap">
            Connect Integration
          </button>
        </div>

        <div className="bg-slate-700/30 border border-slate-600/30 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                <i className="ri-video-chat-fill text-white text-2xl"></i>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">Video Conferencing</h4>
                <p className="text-slate-300">Zoom Integration</p>
              </div>
            </div>
            <span className="text-sm bg-gradient-to-r from-teal-500/20 to-teal-400/10 text-teal-300 px-4 py-2 rounded-xl font-semibold border border-teal-500/30">Connected</span>
          </div>
          <button className="w-full border border-slate-600/50 text-white py-3 rounded-xl hover:bg-slate-600/50 transition-all duration-300 font-semibold whitespace-nowrap">
            Manage API Keys
          </button>
        </div>

        <div className="bg-slate-700/30 border border-slate-600/30 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
                <i className="ri-pie-chart-fill text-white text-2xl"></i>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">Analytics</h4>
                <p className="text-slate-300">Google Analytics</p>
              </div>
            </div>
            <span className="text-sm bg-gradient-to-r from-slate-500/20 to-slate-400/10 text-slate-300 px-4 py-2 rounded-xl font-semibold border border-slate-500/30">Not Connected</span>
          </div>
          <button className="w-full bg-gradient-to-r from-teal-500 to-teal-600 text-white py-3 rounded-xl hover:shadow-lg hover:shadow-teal-500/25 transition-all duration-300 font-semibold whitespace-nowrap">
            Setup Tracking
          </button>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return renderGeneralSettings();
      case 'security':
        return renderSecuritySettings();
      case 'notifications':
        return renderNotificationSettings();
      case 'backup':
        return renderBackupSettings();
      case 'integrations':
        return renderIntegrationsSettings();
      default:
        return renderGeneralSettings();
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">System Settings</h1>
          <p className="text-slate-300 text-lg">Configure platform settings and system preferences</p>
        </div>
        <div className="flex items-center space-x-4">
          <button className="px-6 py-3 border border-slate-600/50 text-slate-300 rounded-xl hover:bg-slate-700/50 hover:text-white transition-all duration-300 font-semibold whitespace-nowrap">
            Reset to Defaults
          </button>
          <button className="px-6 py-3 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl hover:shadow-lg hover:shadow-teal-500/25 transition-all duration-300 font-semibold whitespace-nowrap">
            Save Changes
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl overflow-hidden">
        <div className="border-b border-slate-700/50">
          <div className="flex space-x-8 px-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-3 py-6 px-2 border-b-3 font-bold text-lg transition-all duration-300 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-teal-400 text-teal-400'
                    : 'border-transparent text-slate-300 hover:text-white hover:border-slate-600'
                }`}
              >
                <i className={tab.icon}></i>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-8">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}