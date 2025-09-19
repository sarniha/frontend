import { useState, useCallback } from 'react';
import { Alumni, JobPosting, Event, MentorshipRequest, ForumPost } from '../types/alumni';

export const useAlumni = () => {
  const [alumni] = useState<Alumni>({
    id: 'alumni-1',
    personalInfo: {
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      phone: '+1 (555) 123-4567',
      graduationYear: 2018,
      branch: 'Computer Science Engineering',
      currentJob: {
        title: 'Senior Software Engineer',
        company: 'Tech Innovations Inc.',
        location: 'San Francisco, CA',
        startDate: new Date('2020-03-15')
      },
      linkedIn: 'https://linkedin.com/in/sarahjohnson',
      profilePicture: undefined
    },
    achievements: [
      {
        id: '1',
        type: 'award',
        title: 'Employee of the Year',
        description: 'Recognized for outstanding performance and leadership',
        date: new Date('2023-12-01'),
        organization: 'Tech Innovations Inc.'
      },
      {
        id: '2',
        type: 'certification',
        title: 'AWS Solutions Architect',
        description: 'Professional certification in cloud architecture',
        date: new Date('2023-06-15'),
        organization: 'Amazon Web Services'
      }
    ],
    privacySettings: {
      showPersonalInfo: 'alumni',
      showCurrentJob: 'public',
      showAchievements: 'public',
      allowStudentMessages: true,
      allowMentorshipRequests: true
    },
    connections: [
      {
        id: '1',
        userId: 'user-1',
        name: 'John Smith',
        type: 'alumni',
        status: 'accepted',
        connectedDate: new Date('2023-01-15'),
        graduationYear: 2017,
        branch: 'Computer Science Engineering'
      },
      {
        id: '2',
        userId: 'user-2',
        name: 'Emily Davis',
        type: 'student',
        status: 'pending',
        branch: 'Computer Science Engineering'
      }
    ],
    mentorshipStatus: 'available',
    stats: {
      totalConnections: 45,
      studentConnections: 18,
      alumniConnections: 27,
      jobsPosted: 3,
      applicationsReceived: 12,
      eventsAttended: 8,
      mentorshipSessions: 15,
      forumPosts: 7,
      totalContributions: 2500
    }
  });

  const [jobPostings] = useState<JobPosting[]>([]);
  const [events] = useState<Event[]>([]);
  const [mentorshipRequests] = useState<MentorshipRequest[]>([
    {
      id: '1',
      studentId: 'student-1',
      studentName: 'Alex Chen',
      studentBranch: 'Computer Science Engineering',
      studentYear: 3,
      message: 'Hi Sarah! I\'m really interested in pursuing a career in software engineering and would love to learn from your experience. Could you mentor me?',
      requestDate: new Date('2024-01-10'),
      status: 'pending',
      mentorshipGoals: ['Career Guidance', 'Technical Skills', 'Interview Preparation']
    }
  ]);
  const [forumPosts] = useState<ForumPost[]>([]);

  const updateAlumni = useCallback((updates: Partial<Alumni>) => {
    // In a real app, this would make an API call
    console.log('Updating alumni:', updates);
  }, []);

  const createJobPosting = useCallback((job: Omit<JobPosting, 'id' | 'postedDate' | 'applications'>) => {
    // In a real app, this would make an API call
    console.log('Creating job posting:', job);
  }, []);

  const createEvent = useCallback((event: Omit<Event, 'id' | 'registeredAttendees'>) => {
    // In a real app, this would make an API call
    console.log('Creating event:', event);
  }, []);

  const acceptMentorshipRequest = useCallback((requestId: string) => {
    // In a real app, this would make an API call
    console.log('Accepting mentorship request:', requestId);
  }, []);

  const createForumPost = useCallback((post: Omit<ForumPost, 'id' | 'createdDate' | 'likes' | 'replies'>) => {
    // In a real app, this would make an API call
    console.log('Creating forum post:', post);
  }, []);

  return {
    alumni,
    jobPostings,
    events,
    mentorshipRequests,
    forumPosts,
    updateAlumni,
    createJobPosting,
    createEvent,
    acceptMentorshipRequest,
    createForumPost
  };
};