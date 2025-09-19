import React, { useState } from 'react';
import { 
  User, Users, Briefcase, Calendar, MessageCircle, 
  Award, Bell, BarChart3, Heart, HelpCircle,
  GraduationCap, TrendingUp, Sparkles, Star, Trophy
} from 'lucide-react';
import { ProfileManagement } from './ProfileManagement';
import { NetworkingHub } from './NetworkingHub';
import { JobBoard } from './JobBoard';
import { EventsCalendar } from './EventsCalendar';
import { MentorshipCenter } from './MentorshipCenter';
import { DiscussionForum } from './DiscussionForum';
import { ContributionStats } from './ContributionStats';
import { DonationForm } from './DonationForm';
import { useContributions } from '../hooks/useContributions';
import { Alumni } from '../types/alumni';

interface AlumniDashboardProps {
  alumni: Alumni;
}

export const AlumniDashboard: React.FC<AlumniDashboardProps> = ({ alumni }) => {
  const [activeSection, setActiveSection] = useState('overview');
  const { contributions, addContribution, stats } = useContributions();

  const navigationItems = [
    { id: 'overview', label: 'Dashboard', icon: BarChart3 },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'networking', label: 'Network', icon: Users },
    { id: 'jobs', label: 'Jobs', icon: Briefcase },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'mentorship', label: 'Mentorship', icon: MessageCircle },
    { id: 'forum', label: 'Forum', icon: Award },
    { id: 'contributions', label: 'Contributions', icon: Heart },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'help', label: 'Help', icon: HelpCircle }
  ];

  const OverviewDashboard = () => (
    <div className="space-y-8 animate-fadeInUp perspective">
      {/* Welcome Section */}
      <div className="bg-gradient-to-br from-green-600 via-teal-600 to-blue-700 rounded-3xl p-10 text-white relative overflow-hidden card-hover animate-gradientShift">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-y-32 translate-x-32 animate-float3d"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full translate-y-24 -translate-x-24 animate-float3d" style={{animationDelay: '-2s'}}></div>
        <div className="flex items-center space-x-6">
          <div className="w-28 h-28 glass rounded-3xl flex items-center justify-center animate-float3d shadow-2xl">
            <GraduationCap size={40} className="text-white drop-shadow-lg" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-2">
              <h1 className="text-5xl font-bold text-shadow-lg">Welcome back, {alumni.personalInfo.name.split(' ')[0]}!</h1>
              <Sparkles size={28} className="text-yellow-300 animate-pulse animate-float" />
            </div>
            <p className="text-white/90 text-2xl mt-3 font-semibold text-shadow">
              {alumni.personalInfo.currentJob.title} at {alumni.personalInfo.currentJob.company}
            </p>
            <p className="text-white/80 mt-3 text-lg text-shadow">Class of {alumni.personalInfo.graduationYear} • {alumni.personalInfo.branch}</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="card-3d rounded-3xl p-8 card-hover floating-card stagger-1 border-gradient">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-blue rounded-2xl flex items-center justify-center shadow-lg glow-blue animate-float">
              <Users size={26} className="text-white" />
            </div>
            <div>
              <p className="text-4xl font-bold text-white mb-1 text-shadow">{alumni.stats.totalConnections}</p>
              <p className="text-white/70 text-sm font-medium">Total Connections</p>
            </div>
          </div>
        </div>

        <div className="card-3d rounded-3xl p-8 card-hover floating-card stagger-2 border-gradient">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-green rounded-2xl flex items-center justify-center shadow-lg glow-green animate-float" style={{animationDelay: '-0.5s'}}>
              <Briefcase size={26} className="text-white" />
            </div>
            <div>
              <p className="text-4xl font-bold text-white mb-1 text-shadow">{alumni.stats.jobsPosted}</p>
              <p className="text-white/70 text-sm font-medium">Jobs Posted</p>
            </div>
          </div>
        </div>

        <div className="card-3d rounded-3xl p-8 card-hover floating-card stagger-3 border-gradient">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-purple rounded-2xl flex items-center justify-center shadow-lg glow-purple animate-float" style={{animationDelay: '-1s'}}>
              <MessageCircle size={26} className="text-white" />
            </div>
            <div>
              <p className="text-4xl font-bold text-white mb-1 text-shadow">{alumni.stats.mentorshipSessions}</p>
              <p className="text-white/70 text-sm font-medium">Mentorship Sessions</p>
            </div>
          </div>
        </div>

        <div className="card-3d rounded-3xl p-8 card-hover floating-card stagger-4 border-gradient">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg animate-float" style={{animationDelay: '-1.5s', boxShadow: '0 0 20px rgba(249, 115, 22, 0.3)'}}>
              <TrendingUp size={26} className="text-white" />
            </div>
            <div>
              <p className="text-4xl font-bold text-white mb-1 text-shadow">${alumni.stats.totalContributions.toLocaleString()}</p>
              <p className="text-white/70 text-sm font-medium">Total Contributions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="card-3d rounded-3xl shadow-2xl p-10 card-hover border-gradient animate-slideInLeft">
          <div className="flex items-center space-x-2 mb-6">
            <Star size={28} className="text-yellow-400 animate-pulse" />
            <h2 className="text-3xl font-bold text-white text-shadow">Recent Activity</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-6 glass rounded-2xl hover:bg-white/10 transition-all duration-300 cursor-pointer interactive-hover border border-white/5">
              <div className="w-12 h-12 bg-gradient-blue rounded-full flex items-center justify-center shadow-lg glow-blue">
                <Users size={16} className="text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-white text-shadow">New connection request</p>
                <p className="text-sm text-white/60">2 hours ago</p>
              </div>
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse glow-blue"></div>
            </div>
            <div className="flex items-center space-x-4 p-6 glass rounded-2xl hover:bg-white/10 transition-all duration-300 cursor-pointer interactive-hover border border-white/5">
              <div className="w-12 h-12 bg-gradient-green rounded-full flex items-center justify-center shadow-lg glow-green">
                <Briefcase size={16} className="text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-white text-shadow">Job application received</p>
                <p className="text-sm text-white/60">1 day ago</p>
              </div>
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse glow-green"></div>
            </div>
            <div className="flex items-center space-x-4 p-6 glass rounded-2xl hover:bg-white/10 transition-all duration-300 cursor-pointer interactive-hover border border-white/5">
              <div className="w-12 h-12 bg-gradient-purple rounded-full flex items-center justify-center shadow-lg glow-purple">
                <MessageCircle size={16} className="text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-white text-shadow">Mentorship request</p>
                <p className="text-sm text-white/60">3 days ago</p>
              </div>
              <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse glow-purple"></div>
            </div>
          </div>
        </div>

        <div className="card-3d rounded-3xl shadow-2xl p-10 card-hover border-gradient animate-slideInRight">
          <div className="flex items-center space-x-2 mb-6">
            <Trophy size={28} className="text-indigo-400 animate-pulse" />
            <h2 className="text-3xl font-bold text-white text-shadow">Upcoming Events</h2>
          </div>
          <div className="space-y-4">
            <div className="p-6 glass rounded-2xl hover:bg-white/10 transition-all duration-300 cursor-pointer interactive-hover border border-white/10">
              <h3 className="font-bold text-white text-lg text-shadow">Alumni Tech Meetup</h3>
              <p className="text-white/70 mt-2 font-medium">March 15, 2024 • 6:00 PM</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-sm text-indigo-300 bg-indigo-500/20 px-4 py-2 rounded-full font-medium border border-indigo-400/30">Virtual Event</span>
                <button className="text-indigo-400 hover:text-indigo-300 font-semibold text-sm transition-colors">Join →</button>
              </div>
            </div>
            <div className="p-6 glass rounded-2xl hover:bg-white/10 transition-all duration-300 cursor-pointer interactive-hover border border-white/10">
              <h3 className="font-bold text-white text-lg text-shadow">Career Guidance Workshop</h3>
              <p className="text-white/70 mt-2 font-medium">March 20, 2024 • 2:00 PM</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-sm text-green-300 bg-green-500/20 px-4 py-2 rounded-full font-medium border border-green-400/30">Main Campus</span>
                <button className="text-indigo-400 hover:text-indigo-300 font-semibold text-sm transition-colors">Register →</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'overview':
        return <OverviewDashboard />;
      case 'profile':
        return (
          <div className="animate-fadeInUp">
            <ProfileManagement alumni={alumni} onUpdate={() => {}} />
          </div>
        );
      case 'networking':
        return (
          <div className="animate-fadeInUp">
            <NetworkingHub 
              connections={alumni.connections} 
              mentorshipRequests={[]}
              onAcceptConnection={() => {}}
              onSendMessage={() => {}}
            />
          </div>
        );
      case 'jobs':
        return (
          <div className="animate-fadeInUp">
            <JobBoard 
              jobPostings={[]}
              onCreateJob={() => {}}
              onUpdateJob={() => {}}
              onDeleteJob={() => {}}
            />
          </div>
        );
      case 'events':
        return (
          <div className="animate-fadeInUp">
            <EventsCalendar 
              events={[]}
              onRegisterEvent={() => {}}
              onCreateEvent={() => {}}
            />
          </div>
        );
      case 'mentorship':
        return (
          <div className="animate-fadeInUp">
            <MentorshipCenter 
              mentorshipRequests={[]}
              mentorshipStatus={alumni.mentorshipStatus}
              onUpdateStatus={() => {}}
              onAcceptRequest={() => {}}
              onRejectRequest={() => {}}
            />
          </div>
        );
      case 'forum':
        return (
          <div className="animate-fadeInUp">
            <DiscussionForum 
              posts={[]}
              onCreatePost={() => {}}
              onLikePost={() => {}}
              onReplyToPost={() => {}}
            />
          </div>
        );
      case 'contributions':
        return (
          <div className="space-y-8 animate-fadeInUp">
            <ContributionStats stats={stats} />
            <DonationForm onSubmit={addContribution} />
          </div>
        );
      case 'notifications':
        return (
          <div className="card-3d rounded-3xl shadow-2xl p-10 animate-fadeInUp border-gradient">
            <h1 className="text-4xl font-bold text-white mb-8 text-shadow">Notifications</h1>
            <div className="text-center py-12">
              <Bell size={64} className="text-white/40 mx-auto mb-6 animate-float" />
              <h3 className="text-2xl font-medium text-white mb-3 text-shadow">No new notifications</h3>
              <p className="text-white/60 text-lg">You're all caught up!</p>
            </div>
          </div>
        );
      case 'help':
        return (
          <div className="card-3d rounded-3xl shadow-2xl p-10 animate-fadeInUp border-gradient">
            <h1 className="text-4xl font-bold text-white mb-8 text-shadow">Help & Support</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 glass rounded-2xl border border-white/10 card-hover">
                <h3 className="text-xl font-semibold text-white mb-3 text-shadow">Contact Alumni Office</h3>
                <p className="text-white/70 mb-6 text-lg">Get in touch with our alumni relations team</p>
                <button className="px-6 py-3 bg-gradient-blue text-white rounded-xl hover:shadow-lg transition-all duration-300 font-semibold glow-blue">
                  Contact Us
                </button>
              </div>
              <div className="p-8 glass rounded-2xl border border-white/10 card-hover">
                <h3 className="text-xl font-semibold text-white mb-3 text-shadow">Technical Support</h3>
                <p className="text-white/70 mb-6 text-lg">Need help with the platform?</p>
                <button className="px-6 py-3 bg-gradient-green text-white rounded-xl hover:shadow-lg transition-all duration-300 font-semibold glow-green">
                  Get Help
                </button>
              </div>
            </div>
          </div>
        );
      default:
        return <OverviewDashboard />;
    }
  };

  return (
    <div className="min-h-screen mesh-gradient">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-80 glass-dark shadow-2xl z-40 border-r border-white/10">
        <div className="p-8 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="w-14 h-14 bg-gradient-green rounded-2xl flex items-center justify-center shadow-lg animate-pulse-glow animate-float3d">
              <GraduationCap className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text text-shadow">Alumni Portal</h1>
              <p className="text-sm text-white/60 font-medium">Professional Dashboard</p>
            </div>
          </div>
        </div>

        <nav className="p-6">
          <div className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center space-x-4 px-6 py-4 rounded-2xl text-left transition-all duration-500 group card-hover ${
                    activeSection === item.id
                      ? 'bg-gradient-green text-white shadow-lg glow-green transform scale-105'
                      : 'text-white/70 hover:bg-white/5 hover:text-white hover:transform hover:scale-105 border border-transparent hover:border-white/10'
                  }`}
                >
                  <Icon size={22} className={`${activeSection === item.id ? 'text-white' : 'group-hover:text-green-400'} transition-colors duration-300`} />
                  <span className="font-semibold text-base text-shadow">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="ml-80 p-8">
        {renderActiveSection()}
      </div>
    </div>
  );
};  