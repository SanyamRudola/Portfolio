'use client';

import { useState } from 'react';

export default function Admin() {
  const [activeTab, setActiveTab] = useState('writings');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });

  const handleLogin = (e) => {
    e.preventDefault();
    // TODO: Implement actual authentication with backend
    console.log('Login attempted:', loginData);
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full app-card p-8">
          <h1 className="text-3xl font-bold mb-6 text-center">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg"
          >
            Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="app-card mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('writings')}
              className={`px-6 py-4 font-medium ${
                activeTab === 'writings'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Writings
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              className={`px-6 py-4 font-medium ${
                activeTab === 'messages'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Messages
            </button>
            <button
              onClick={() => setActiveTab('spam')}
              className={`px-6 py-4 font-medium ${
                activeTab === 'spam'
                  ? 'border-b-2 border-blue-600 text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Spam Control
            </button>
          </div>

          <div className="p-6">
            {activeTab === 'writings' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold">Manage Writings</h2>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Create New Writing
                  </button>
                </div>
                <div className="space-y-4">
                  <div className="app-card p-4">
                    <h3 className="font-semibold mb-2">Sample Writing Title</h3>
                    <div className="flex gap-2">
                      <button className="px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded">
                        Edit
                      </button>
                      <button className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'messages' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Contact Messages</h2>
                <div className="space-y-4">
                  <div className="app-card p-4">
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">John Doe</span>
                      <span className="text-sm text-gray-500">2 hours ago</span>
                    </div>
                    <p className="text-gray-700 mb-2">john@example.com</p>
                    <p className="text-gray-600">Sample message content...</p>
                    <div className="mt-4 flex gap-2">
                      <button className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'spam' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Spam Control</h2>
                <div className="mb-6">
                  <input
                    type="text"
                    placeholder="Enter email or IP to block"
                    className="px-4 py-2 border border-gray-300 rounded-lg mr-2"
                  />
                  <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                    Block
                  </button>
                </div>
                <div className="space-y-2">
                  <div className="app-card flex justify-between items-center p-3">
                    <span>spam@example.com</span>
                    <button className="text-sm text-red-600 hover:underline">Unblock</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
