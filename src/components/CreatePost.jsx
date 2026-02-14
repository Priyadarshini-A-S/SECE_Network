import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { domains } from '../mock/users';

const CreatePost = ({ onPost }) => {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [selectedDomain, setSelectedDomain] = useState(user?.domains?.[0] || '');
  const [lookingForTeammates, setLookingForTeammates] = useState(false);

  const handleSubmit = () => {
    if (content.trim() && selectedDomain) {
      onPost({
        userId: user.id,
        content,
        domain: selectedDomain,
        lookingForTeammates
      });
      setContent('');
      setLookingForTeammates(false);
    }
  };

  return (
    <div className="card">
      <div className="flex space-x-3">
        <img
          src={user?.avatar}
          alt={user?.name}
          className="w-12 h-12 rounded-full"
        />
        <div className="flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your thoughts, events, or find teammates..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
            rows="3"
          />
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <select
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
              >
                <option value="">Select Domain</option>
                {domains.map(domain => (
                  <option key={domain} value={domain}>{domain}</option>
                ))}
              </select>
              <label className="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={lookingForTeammates}
                  onChange={(e) => setLookingForTeammates(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                />
                <span>Looking for teammates</span>
              </label>
            </div>
            <button
              onClick={handleSubmit}
              disabled={!content.trim() || !selectedDomain}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
