import React, { useState } from 'react';
import { Users, MessageCircle, UserPlus, Search, Filter, GraduationCap, Briefcase } from 'lucide-react';
import { Connection, MentorshipRequest } from '../types/alumni';

interface NetworkingHubProps {
  connections: Connection[];
  mentorshipRequests: MentorshipRequest[];
  onAcceptConnection: (connectionId: string) => void;
  onSendMessage: (userId: string) => void;
}

export const NetworkingHub: React.FC<NetworkingHubProps> = ({
  connections,
  mentorshipRequests,
  onAcceptConnection,
  onSendMessage
}) => {
  const [activeTab, setActiveTab] = useState<'connections' | 'requests' | 'discover'>('connections');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'alumni' | 'students'>('all');

  const filteredConnections = connections.filter(conn => {
    const matchesSearch = conn.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || conn.type === filterType.slice(0, -1);
    return matchesSearch && matchesFilter && conn.status === 'accepted';
  });

  const pendingConnections = connections.filter(conn => conn.status === 'pending');

  const tabs = [
    { id: 'connections' as const, label: 'My Network', icon: Users, count: filteredConnections.length },
    { id: 'requests' as const, label: 'Requests', icon: UserPlus, count: pendingConnections.length + mentorshipRequests.length },
    { id: 'discover' as const, label: 'Discover', icon: Search, count: 0 }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-6">
        <h1 className="text-3xl font-bold text-white">Networking Hub</h1>
        <p className="text-blue-100 mt-2">Connect with fellow alumni and mentor students</p>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex space-x-8 px-8">
          {tabs.map(({ id, label, icon: Icon, count }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center space-x-2 py-4 border-b-2 font-medium transition-colors ${
                activeTab === id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Icon size={18} />
              <span>{label}</span>
              {count > 0 && (
                <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                  {count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        {activeTab === 'connections' && (
          <div className="space-y-6">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search connections..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="relative">
                <Filter size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value as any)}
                  className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Connections</option>
                  <option value="alumni">Alumni Only</option>
                  <option value="students">Students Only</option>
                </select>
              </div>
            </div>

            {/* Connections Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredConnections.map((connection) => (
                <div key={connection.id} className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                      {connection.profilePicture ? (
                        <img 
                          src={connection.profilePicture} 
                          alt={connection.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-white font-semibold">
                          {connection.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{connection.name}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        {connection.type === 'alumni' ? (
                          <>
                            <GraduationCap size={14} />
                            <span>Class of {connection.graduationYear}</span>
                          </>
                        ) : (
                          <>
                            <Briefcase size={14} />
                            <span>Current Student</span>
                          </>
                        )}
                      </div>
                      {connection.branch && (
                        <p className="text-sm text-gray-500">{connection.branch}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onSendMessage(connection.userId)}
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <MessageCircle size={16} />
                      <span>Message</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredConnections.length === 0 && (
              <div className="text-center py-12">
                <Users size={48} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No connections found</h3>
                <p className="text-gray-500">Try adjusting your search or explore new connections</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="space-y-6">
            {/* Connection Requests */}
            {pendingConnections.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Connection Requests</h3>
                <div className="space-y-4">
                  {pendingConnections.map((request) => (
                    <div key={request.id} className="bg-gray-50 rounded-lg p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                            <span className="text-white font-semibold">
                              {request.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{request.name}</h4>
                            <p className="text-sm text-gray-600">
                              {request.type === 'alumni' ? `Class of ${request.graduationYear}` : 'Current Student'}
                            </p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => onAcceptConnection(request.id)}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                          >
                            Accept
                          </button>
                          <button className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors">
                            Decline
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Mentorship Requests */}
            {mentorshipRequests.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Mentorship Requests</h3>
                <div className="space-y-4">
                  {mentorshipRequests.map((request) => (
                    <div key={request.id} className="bg-gray-50 rounded-lg p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-4 mb-3">
                            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                              <span className="text-white font-semibold">
                                {request.studentName.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{request.studentName}</h4>
                              <p className="text-sm text-gray-600">
                                {request.studentBranch} • Year {request.studentYear}
                              </p>
                            </div>
                          </div>
                          <p className="text-gray-700 mb-3">{request.message}</p>
                          <div className="flex flex-wrap gap-2">
                            {request.mentorshipGoals.map((goal, index) => (
                              <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                {goal}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="flex flex-col space-y-2 ml-4">
                          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                            Accept
                          </button>
                          <button className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors">
                            Decline
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {pendingConnections.length === 0 && mentorshipRequests.length === 0 && (
              <div className="text-center py-12">
                <UserPlus size={48} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No pending requests</h3>
                <p className="text-gray-500">You're all caught up with connection and mentorship requests</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'discover' && (
          <div className="space-y-6">
            <div className="text-center py-12">
              <Search size={48} className="text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Discover New Connections</h3>
              <p className="text-gray-500 mb-6">Find alumni and students to expand your network</p>
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Browse Alumni Directory
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};