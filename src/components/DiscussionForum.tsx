import React, { useState } from 'react';
import { MessageSquare, Plus, ThumbsUp, Reply, Search, Filter, TrendingUp } from 'lucide-react';
import { ForumPost, ForumReply } from '../types/alumni';

interface DiscussionForumProps {
  posts: ForumPost[];
  onCreatePost: (post: Omit<ForumPost, 'id' | 'createdDate' | 'likes' | 'replies'>) => void;
  onLikePost: (postId: string) => void;
  onReplyToPost: (postId: string, reply: Omit<ForumReply, 'id' | 'createdDate' | 'likes'>) => void;
}

export const DiscussionForum: React.FC<DiscussionForumProps> = ({
  posts,
  onCreatePost,
  onLikePost,
  onReplyToPost
}) => {
  const [activeTab, setActiveTab] = useState<'browse' | 'create'>('browse');
  const [selectedCategory, setSelectedCategory] = useState<'all' | ForumPost['category']>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPost, setSelectedPost] = useState<ForumPost | null>(null);

  const categories = [
    { id: 'all' as const, label: 'All Posts', color: 'bg-gray-100 text-gray-800' },
    { id: 'career-advice' as const, label: 'Career Advice', color: 'bg-blue-100 text-blue-800' },
    { id: 'higher-studies' as const, label: 'Higher Studies', color: 'bg-green-100 text-green-800' },
    { id: 'industry-trends' as const, label: 'Industry Trends', color: 'bg-purple-100 text-purple-800' },
    { id: 'general' as const, label: 'General Discussion', color: 'bg-orange-100 text-orange-800' }
  ];

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const tabs = [
    { id: 'browse' as const, label: 'Browse Discussions', icon: MessageSquare, count: posts.length },
    { id: 'create' as const, label: 'Start Discussion', icon: Plus, count: 0 }
  ];

  const CreatePostForm = () => {
    const [formData, setFormData] = useState({
      title: '',
      content: '',
      category: 'general' as ForumPost['category'],
      tags: ['']
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onCreatePost({
        ...formData,
        authorId: 'current-user-id',
        authorName: 'Current User',
        tags: formData.tags.filter(tag => tag.trim() !== '')
      });
      setActiveTab('browse');
    };

    return (
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Discussion Title</label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            placeholder="What would you like to discuss?"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value as ForumPost['category'] })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          >
            <option value="career-advice">Career Advice</option>
            <option value="higher-studies">Higher Studies</option>
            <option value="industry-trends">Industry Trends</option>
            <option value="general">General Discussion</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
          <textarea
            required
            rows={8}
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            placeholder="Share your thoughts, questions, or insights..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Tags (Optional)</label>
          {formData.tags.map((tag, index) => (
            <div key={index} className="flex space-x-2 mb-2">
              <input
                type="text"
                value={tag}
                onChange={(e) => {
                  const newTags = [...formData.tags];
                  newTags[index] = e.target.value;
                  setFormData({ ...formData, tags: newTags });
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Add a tag"
              />
              {index === formData.tags.length - 1 && (
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, tags: [...formData.tags, ''] })}
                  className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                >
                  +
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
          >
            Start Discussion
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('browse')}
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
      <div className="bg-gradient-to-r from-orange-600 to-red-700 px-8 py-6">
        <h1 className="text-3xl font-bold text-white">Discussion Forum</h1>
        <p className="text-orange-100 mt-2">Share knowledge and connect with the alumni community</p>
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
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Icon size={18} />
              <span>{label}</span>
              {count > 0 && (
                <span className="bg-orange-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                  {count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        {activeTab === 'browse' && (
          <div className="space-y-6">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search discussions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
              <div className="relative">
                <Filter size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as any)}
                  className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>{category.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-orange-500 text-white'
                      : category.color + ' hover:bg-opacity-80'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>

            {/* Posts List */}
            <div className="space-y-4">
              {filteredPosts.length === 0 ? (
                <div className="text-center py-12">
                  <MessageSquare size={48} className="text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No discussions found</h3>
                  <p className="text-gray-500 mb-6">Be the first to start a discussion in this category</p>
                  <button
                    onClick={() => setActiveTab('create')}
                    className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                  >
                    Start Discussion
                  </button>
                </div>
              ) : (
                filteredPosts.map((post) => (
                  <div key={post.id} className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{post.title}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                          <span>By {post.authorName}</span>
                          <span>{post.createdDate.toLocaleDateString()}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            categories.find(c => c.id === post.category)?.color || 'bg-gray-100 text-gray-800'
                          }`}>
                            {categories.find(c => c.id === post.category)?.label}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-700 mb-4 line-clamp-3">{post.content}</p>

                    {post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <button
                          onClick={() => onLikePost(post.id)}
                          className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors"
                        >
                          <ThumbsUp size={16} />
                          <span>{post.likes}</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors">
                          <Reply size={16} />
                          <span>{post.replies.length} replies</span>
                        </button>
                      </div>
                      <button
                        onClick={() => setSelectedPost(post)}
                        className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                      >
                        View Discussion
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'create' && <CreatePostForm />}
      </div>
    </div>
  );
};