import React, { useState } from 'react';
import { Calendar, MapPin, Users, Clock, Plus, Video, Building } from 'lucide-react';
import { Event } from '../types/alumni';

interface EventsCalendarProps {
  events: Event[];
  onRegisterEvent: (eventId: string) => void;
  onCreateEvent: (event: Omit<Event, 'id' | 'registeredAttendees'>) => void;
}

export const EventsCalendar: React.FC<EventsCalendarProps> = ({
  events,
  onRegisterEvent,
  onCreateEvent
}) => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'my-events' | 'create'>('upcoming');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const upcomingEvents = events.filter(event => 
    event.status === 'upcoming' && event.date > new Date()
  );

  const myEvents = events.filter(event => 
    event.organizer === 'current-user-id'
  );

  const tabs = [
    { id: 'upcoming' as const, label: 'Upcoming Events', icon: Calendar, count: upcomingEvents.length },
    { id: 'my-events' as const, label: 'My Events', icon: Users, count: myEvents.length },
    { id: 'create' as const, label: 'Host Event', icon: Plus, count: 0 }
  ];

  const getEventTypeIcon = (type: Event['type']) => {
    switch (type) {
      case 'reunion': return Users;
      case 'webinar': return Video;
      case 'workshop': return Building;
      case 'networking': return Users;
      case 'career-talk': return Building;
      default: return Calendar;
    }
  };

  const getEventTypeColor = (type: Event['type']) => {
    switch (type) {
      case 'reunion': return 'bg-purple-100 text-purple-800';
      case 'webinar': return 'bg-blue-100 text-blue-800';
      case 'workshop': return 'bg-green-100 text-green-800';
      case 'networking': return 'bg-orange-100 text-orange-800';
      case 'career-talk': return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const CreateEventForm = () => {
    const [formData, setFormData] = useState({
      title: '',
      description: '',
      type: 'networking' as Event['type'],
      date: '',
      location: '',
      isVirtual: false,
      maxAttendees: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onCreateEvent({
        ...formData,
        date: new Date(formData.date),
        organizer: 'current-user-id',
        maxAttendees: formData.maxAttendees ? parseInt(formData.maxAttendees) : undefined,
        status: 'upcoming'
      });
      setActiveTab('my-events');
    };

    return (
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Event Title</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Event Type</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value as Event['type'] })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="networking">Networking</option>
              <option value="webinar">Webinar</option>
              <option value="workshop">Workshop</option>
              <option value="career-talk">Career Talk</option>
              <option value="reunion">Reunion</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date & Time</label>
            <input
              type="datetime-local"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder={formData.isVirtual ? "Meeting link will be provided" : "Enter venue address"}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Max Attendees (Optional)</label>
            <input
              type="number"
              value={formData.maxAttendees}
              onChange={(e) => setFormData({ ...formData, maxAttendees: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="isVirtual"
            checked={formData.isVirtual}
            onChange={(e) => setFormData({ ...formData, isVirtual: e.target.checked })}
            className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
          />
          <label htmlFor="isVirtual" className="text-sm text-gray-700">This is a virtual event</label>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Event Description</label>
          <textarea
            required
            rows={4}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Create Event
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('upcoming')}
            className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-700 px-8 py-6">
        <h1 className="text-3xl font-bold text-white">Events & Reunions</h1>
        <p className="text-purple-100 mt-2">Stay connected through alumni events and networking opportunities</p>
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
                  ? 'border-purple-500 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Icon size={18} />
              <span>{label}</span>
              {count > 0 && (
                <span className="bg-purple-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                  {count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        {activeTab === 'upcoming' && (
          <div className="space-y-6">
            {upcomingEvents.length === 0 ? (
              <div className="text-center py-12">
                <Calendar size={48} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No upcoming events</h3>
                <p className="text-gray-500 mb-6">Check back later for new events or create your own</p>
                <button
                  onClick={() => setActiveTab('create')}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Host an Event
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {upcomingEvents.map((event) => {
                  const EventIcon = getEventTypeIcon(event.type);
                  return (
                    <div key={event.id} className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                            <EventIcon size={20} className="text-purple-600" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getEventTypeColor(event.type)}`}>
                              {event.type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                            </span>
                          </div>
                        </div>
                        {event.isVirtual && (
                          <Video size={20} className="text-blue-500" />
                        )}
                      </div>

                      <p className="text-gray-700 text-sm mb-4 line-clamp-2">{event.description}</p>

                      <div className="space-y-2 text-sm text-gray-600 mb-4">
                        <div className="flex items-center">
                          <Clock size={14} className="mr-2" />
                          {event.date.toLocaleDateString()} at {event.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                        <div className="flex items-center">
                          <MapPin size={14} className="mr-2" />
                          {event.location}
                        </div>
                        <div className="flex items-center">
                          <Users size={14} className="mr-2" />
                          {event.registeredAttendees.length} registered
                          {event.maxAttendees && ` / ${event.maxAttendees} max`}
                        </div>
                      </div>

                      <button
                        onClick={() => onRegisterEvent(event.id)}
                        className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                      >
                        Register for Event
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'my-events' && (
          <div className="space-y-6">
            {myEvents.length === 0 ? (
              <div className="text-center py-12">
                <Users size={48} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No events hosted yet</h3>
                <p className="text-gray-500 mb-6">Create your first event to bring the alumni community together</p>
                <button
                  onClick={() => setActiveTab('create')}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Host Your First Event
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {myEvents.map((event) => (
                  <div key={event.id} className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
                        <p className="text-gray-600">{event.date.toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          event.status === 'upcoming' ? 'bg-green-100 text-green-800' :
                          event.status === 'ongoing' ? 'bg-blue-100 text-blue-800' :
                          event.status === 'completed' ? 'bg-gray-100 text-gray-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                        </span>
                        <span className="text-sm text-gray-600">
                          {event.registeredAttendees.length} attendees
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm">{event.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'create' && <CreateEventForm />}
      </div>
    </div>
  );
};