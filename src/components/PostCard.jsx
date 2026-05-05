import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const PostCard = ({ post, onLike, onComment }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [interested, setInterested] = useState(false);
  const [requests, setRequests] = useState(null);
  const [showRequests, setShowRequests] = useState(false);

  const author = post.author || {};
  const isLiked = post.likedBy?.includes(user?.id);
  const isOwner = post.userId === user?.id;
  const isTeammatePost = post.lookingForTeammates || post.type === 'LOOKING_FOR_TEAMMATE';

  const handleComment = () => {
    if (commentText.trim()) {
      onComment(post.id, { content: commentText });
      setCommentText('');
    }
  };

  const handleInterested = async () => {
    try {
      await api.teammate.sendInterest(post.id);
      setInterested(true);
    } catch {
      setInterested(true); // already sent
    }
  };

  const loadRequests = async () => {
    if (showRequests) { setShowRequests(false); return; }
    try {
      const res = await api.teammate.getRequestsForPost(post.id);
      setRequests(res.data);
      setShowRequests(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAccept = async (requestId) => {
    try {
      const res = await api.teammate.accept(requestId);
      setRequests(prev => prev.map(r => r.id === requestId ? { ...r, status: 'ACCEPTED' } : r));
      // Navigate to the auto-created group chat
      if (res.data.group?.id) {
        navigate(`/groups/${res.data.group.id}`);
      }
    } catch (err) { console.error(err); }
  };

  const handleReject = async (requestId) => {
    try {
      await api.teammate.reject(requestId);
      setRequests(prev => prev.map(r => r.id === requestId ? { ...r, status: 'REJECTED' } : r));
    } catch (err) { console.error(err); }
  };

  const formatTime = (timestamp) => {
    const diff = Math.floor((new Date() - new Date(timestamp)) / 1000);
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <div className="card">
      <div className="flex items-start space-x-3">
        <img
          src={author.avatar || `https://ui-avatars.com/api/?name=${author.name}&background=random&color=fff`}
          alt={author.name}
          className="w-12 h-12 rounded-full"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900">{author.name}</h3>
              <p className="text-sm text-gray-500">{formatTime(post.timestamp || post.createdAt)}</p>
            </div>
            <span className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-xs font-medium">
              {post.domain}
            </span>
          </div>

          <p className="mt-3 text-gray-700 leading-relaxed">{post.content}</p>

          {isTeammatePost && (
            <div className="mt-3 inline-flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
              </svg>
              Looking for teammates
            </div>
          )}

          <div className="mt-4 flex items-center space-x-4 pt-4 border-t flex-wrap gap-y-2">
            <button
              onClick={() => onLike(post.id)}
              className={`flex items-center space-x-2 ${isLiked ? 'text-blue-600' : 'text-gray-600'} hover:text-blue-600 transition`}
            >
              <svg className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
              </svg>
              <span className="text-sm font-medium">{post.likes}</span>
            </button>

            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="text-sm font-medium">{post.comments?.length || 0}</span>
            </button>

            {/* Interested button — shown to non-owners on teammate posts */}
            {isTeammatePost && !isOwner && (
              <button
                onClick={handleInterested}
                disabled={interested}
                className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium transition ${
                  interested
                    ? 'bg-green-100 text-green-700 cursor-default'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {interested ? '✓ Interest Sent' : '🤝 Interested'}
              </button>
            )}

            {/* View Requests — shown only to post owner on teammate posts */}
            {isTeammatePost && isOwner && (
              <button
                onClick={loadRequests}
                className="flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-700 hover:bg-purple-200 transition"
              >
                👥 {showRequests ? 'Hide' : 'View'} Requests
              </button>
            )}
          </div>

          {/* Teammate Requests Panel */}
          {showRequests && requests && (
            <div className="mt-4 border border-purple-100 rounded-lg p-4 bg-purple-50">
              <h4 className="font-semibold text-purple-800 mb-3">Teammate Requests</h4>
              {requests.length === 0 ? (
                <p className="text-sm text-gray-500">No requests yet</p>
              ) : (
                <div className="space-y-3">
                  {requests.map(req => (
                    <div key={req.id} className="flex items-center justify-between bg-white p-3 rounded-lg shadow-sm">
                      <div className="flex items-center space-x-3">
                        <img
                          src={req.requester.avatar}
                          alt={req.requester.name}
                          className="w-9 h-9 rounded-full"
                        />
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{req.requester.name}</p>
                          <p className="text-xs text-gray-500">@{req.requester.username}</p>
                          {req.requester.domains && (
                            <div className="flex gap-1 mt-1 flex-wrap">
                              {req.requester.domains.slice(0, 2).map(d => (
                                <span key={d} className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">{d}</span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      {req.status === 'PENDING' ? (
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleAccept(req.id)}
                            className="px-3 py-1 bg-green-600 text-white rounded-lg text-xs font-medium hover:bg-green-700 transition"
                          >
                            Accept
                          </button>
                          <button
                            onClick={() => handleReject(req.id)}
                            className="px-3 py-1 bg-red-100 text-red-600 rounded-lg text-xs font-medium hover:bg-red-200 transition"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                          req.status === 'ACCEPTED' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
                        }`}>
                          {req.status}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Comments Section */}
          {showComments && (
            <div className="mt-4 space-y-3">
              {post.comments?.map(comment => (
                <div key={comment.id} className="flex space-x-2 bg-gray-50 p-3 rounded-lg">
                  <img
                    src={comment.user?.avatar || `https://ui-avatars.com/api/?name=${comment.user?.name}&background=random&color=fff`}
                    alt={comment.user?.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">{comment.user?.name}</p>
                    <p className="text-sm text-gray-700">{comment.content}</p>
                  </div>
                </div>
              ))}
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Write a comment..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                  onKeyPress={(e) => e.key === 'Enter' && handleComment()}
                />
                <button
                  onClick={handleComment}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium"
                >
                  Post
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostCard;
