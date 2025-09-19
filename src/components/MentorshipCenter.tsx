

import React, { useState } from 'react';
import { Users, MessageCircle, Calendar, Award, Clock, CheckCircle } from 'lucide-react';
import { MentorshipRequest } from '../types/alumni';

interface MentorshipCenterProps {
  mentorshipRequests: MentorshipRequest[];
  mentorshipStatus: 'available' | 'busy' | 'unavailable';
  onUpdateStatus: (status: 'available' | 'busy' | 'unavailable') => void;
  onAcceptRequest: (requestId: string) => void;
  onRejectRequest: (requestId: string) => void;
}

export const MentorshipCenter: React.FC<MentorshipCenterProps> = ({
  mentorshipRequests,
  mentorshipStatus,
  onUpdateStatus,
  onAcceptRequest,
  onRejectRequest
}) => {
  const [activeTab, setActiveTab] = useState<'requests' | 'active' | 'settings'>('requests');

  const pendingRequests = mentorshipRequests.filter(req => req.status === 'pending');
  const acceptedRequests = mentorshipRequests.filter(req => req.status === 'accepted');

  const tabs = [
    { id: 'requests' as const, label: 'New Requests', icon: Users, count: pendingRequests.length },
    { id: 'active' as const, label: 'Active Mentorships', icon: MessageCircle, count: acceptedRequests.length },
    { id: 'settings' as const, label: 'Settings', icon: Award, count: 0 }
  ];

  const getStatusColor = (status: typeof mentorshipStatus) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'busy': return 'bg-yellow-100 text-yellow-800';
      case 'unavailable': return 'bg-red-100 text-red-800';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-700 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Mentorship Center</h1>
            <p className="text-indigo-100 mt-2">Guide the next generation of professionals</p>
          </div>
          <div className="text-right">
            <p className="text-indigo-100 text-sm">Current Status</p>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(mentorshipStatus)}`}>
              {mentorshipStatus.charAt(0).toUpperCase() + mentorshipStatus.slice(1)}
            </span>
          </div>
        </div>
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
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Icon size={18} />
              <span>{label}</span>
              {count > 0 && (
                <span className="bg-indigo-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                  {count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        {activeTab === 'requests' && (
          <div className="space-y-6">
            {pendingRequests.length === 0 ? (
              <div className="text-center py-12">
                <Users size={48} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No pending requests</h3>
                <p className="text-gray-500">New mentorship requests will appear here</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingRequests.map((request) => (
                  <div key={request.id} className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-4 mb-3">
                          <div className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center">
                            <span className="text-white font-semibold">
                              {request.studentName.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{request.studentName}</h3>
                            <p className="text-gray-600">
                              {request.studentBranch} • Year {request.studentYear}
                            </p>
                            <div className="flex items-center text-sm text-gray-500 mt-1">
                              <Clock size={14} className="mr-1" />
                              Requested on {request.requestDate.toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <h4 className="font-medium text-gray-900 mb-2">Message:</h4>
                          <p className="text-gray-700 bg-white p-3 rounded-lg">{request.message}</p>
                        </div>

                        <div className="mb-4">
                          <h4 className="font-medium text-gray-900 mb-2">Mentorship Goals:</h4>
                          <div className="flex flex-wrap gap-2">
                            {request.mentorshipGoals.map((goal, index) => (
                              <span key={index} className="px-3 py-1 bg-indigo-100 text-indigo-800 text-sm rounded-full">
                                {goal}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <button
                        onClick={() => onAcceptRequest(request.id)}
                        className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                      >
                        <CheckCircle size={16} />
                        <span>Accept Request</span>
                      </button>
                      <button
                        onClick={() => onRejectRequest(request.id)}
                        className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                      >
                        Decline
                      </button>
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                        <MessageCircle size={16} />
                        <span>Message</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'active' && (
          <div className="space-y-6">
            {acceptedRequests.length === 0 ? (
              <div className="text-center py-12">
                <MessageCircle size={48} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No active mentorships</h3>
                <p className="text-gray-500">Accepted mentorship requests will appear here</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {acceptedRequests.map((mentorship) => (
                  <div key={mentorship.id} className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold">
                          {mentorship.studentName.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{mentorship.studentName}</h3>
                        <p className="text-gray-600 text-sm">
                          {mentorship.studentBranch} • Year {mentorship.studentYear}
                        </p>
                      </div>
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
                        Active
                      </span>
                    </div>

                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {mentorship.mentorshipGoals.map((goal, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                            {goal}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                        <MessageCircle size={14} />
                        <span>Message</span>
                      </button>
                      <button className="flex-1 px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center space-x-2">
                        <Calendar size={14} />
                        <span>Schedule</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Mentorship Availability</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Current Status</label>
                  <select
                    value={mentorshipStatus}
                    onChange={(e) => onUpdateStatus(e.target.value as any)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value="available">Available - Accepting new mentees</option>
                    <option value="busy">Busy - Limited availability</option>
                    <option value="unavailable">Unavailable - Not accepting new mentees</option>
                  </select>
                </div>
                
                <div className="text-sm text-gray-600">
                  <p className="mb-2"><strong>Available:</strong> You're open to new mentorship requests</p>
                  <p className="mb-2"><strong>Busy:</strong> You have limited time but may consider exceptional requests</p>
                  <p><strong>Unavailable:</strong> You're not accepting any new mentorship requests</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Mentorship Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Auto-accept requests from final year students</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Send email notifications for new requests</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Allow students to schedule meetings directly</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};