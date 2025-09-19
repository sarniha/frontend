export interface Alumni {
  id: string;
  personalInfo: {
    name: string;
    email: string;
    phone?: string;
    graduationYear: number;
    branch: string;
    currentJob: {
      title: string;
      company: string;
      location: string;
      startDate: Date;
    };
    linkedIn?: string;
    profilePicture?: string;
  };
  achievements: Achievement[];
  privacySettings: PrivacySettings;
  connections: Connection[];
  mentorshipStatus: 'available' | 'busy' | 'unavailable';
  stats: AlumniStats;
}

export interface Achievement {
  id: string;
  type: 'award' | 'certification' | 'promotion' | 'publication' | 'other';
  title: string;
  description: string;
  date: Date;
  organization?: string;
}

export interface PrivacySettings {
  showPersonalInfo: 'public' | 'alumni' | 'private';
  showCurrentJob: 'public' | 'alumni' | 'private';
  showAchievements: 'public' | 'alumni' | 'private';
  allowStudentMessages: boolean;
  allowMentorshipRequests: boolean;
}

export interface Connection {
  id: string;
  userId: string;
  name: string;
  type: 'alumni' | 'student';
  status: 'pending' | 'accepted' | 'blocked';
  connectedDate?: Date;
  graduationYear?: number;
  branch?: string;
  profilePicture?: string;
}

export interface JobPosting {
  id: string;
  postedBy: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'internship' | 'contract';
  description: string;
  requirements: string[];
  salary?: string;
  applicationDeadline: Date;
  postedDate: Date;
  applications: JobApplication[];
  status: 'active' | 'closed' | 'draft';
}

export interface JobApplication {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  resumeUrl?: string;
  coverLetter?: string;
  appliedDate: Date;
  status: 'pending' | 'reviewed' | 'shortlisted' | 'rejected' | 'hired';
}

export interface Event {
  id: string;
  title: string;
  description: string;
  type: 'reunion' | 'webinar' | 'workshop' | 'networking' | 'career-talk';
  date: Date;
  location: string;
  isVirtual: boolean;
  organizer: string;
  maxAttendees?: number;
  registeredAttendees: string[];
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
}

export interface MentorshipRequest {
  id: string;
  studentId: string;
  studentName: string;
  studentBranch: string;
  studentYear: number;
  message: string;
  requestDate: Date;
  status: 'pending' | 'accepted' | 'rejected';
  mentorshipGoals: string[];
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  read: boolean;
  type: 'text' | 'file' | 'event-invite';
}

export interface ForumPost {
  id: string;
  authorId: string;
  authorName: string;
  title: string;
  content: string;
  category: 'career-advice' | 'higher-studies' | 'industry-trends' | 'general';
  tags: string[];
  createdDate: Date;
  likes: number;
  replies: ForumReply[];
}

export interface ForumReply {
  id: string;
  authorId: string;
  authorName: string;
  content: string;
  createdDate: Date;
  likes: number;
}

export interface AlumniStats {
  totalConnections: number;
  studentConnections: number;
  alumniConnections: number;
  jobsPosted: number;
  applicationsReceived: number;
  eventsAttended: number;
  mentorshipSessions: number;
  forumPosts: number;
  totalContributions: number;
}

export interface Notification {
  id: string;
  type: 'connection-request' | 'event-invite' | 'job-application' | 'mentorship-request' | 'message' | 'institute-update';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
}