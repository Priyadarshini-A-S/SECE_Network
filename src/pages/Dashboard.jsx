import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import CreatePost from '../components/CreatePost';
import PostCard from '../components/PostCard';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const response = await api.posts.getAll();
      setPosts(response.data);
    } catch (error) {
      console.error('Failed to load posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async (postData) => {
    try {
      const response = await api.posts.create(postData);
      setPosts([response.data, ...posts]);
    } catch (error) {
      console.error('Failed to create post:', error);
    }
  };

  const handleLike = async (postId) => {
    try {
      const response = await api.posts.like(postId, user.id);
      setPosts(posts.map(p => p.id === postId ? response.data : p));
    } catch (error) {
      console.error('Failed to like post:', error);
    }
  };

  const handleComment = async (postId, commentData) => {
    try {
      const response = await api.posts.comment(postId, commentData);
      setPosts(posts.map(p => p.id === postId ? response.data : p));
    } catch (error) {
      console.error('Failed to comment:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <Sidebar />
          <div className="flex-1 max-w-2xl space-y-6">
            <CreatePost onPost={handleCreatePost} />
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              posts.map(post => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={handleLike}
                  onComment={handleComment}
                />
              ))
            )}
          </div>
          <div className="w-80 space-y-4">
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-3">Trending Domains</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">GenAI</span>
                  <span className="text-xs text-gray-500">24 posts</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Fullstack</span>
                  <span className="text-xs text-gray-500">18 posts</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">Cloud</span>
                  <span className="text-xs text-gray-500">15 posts</span>
                </div>
              </div>
            </div>
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-3">Upcoming Events</h3>
              <div className="space-y-3">
                <div className="text-sm">
                  <p className="font-medium text-gray-900">AI/ML Hackathon</p>
                  <p className="text-gray-500 text-xs">Jan 20, 2024</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-900">Security Workshop</p>
                  <p className="text-gray-500 text-xs">Jan 22, 2024</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
