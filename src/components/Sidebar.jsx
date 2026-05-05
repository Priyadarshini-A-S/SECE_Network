import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect } from 'react';
import api from '../services/api';

const Sidebar = () => {
  const { user } = useAuth();
  const [connectionCount, setConnectionCount] = useState(0);

  useEffect(() => {
    if (user?.id) {
      api.connections.getConnections(user.id)
        .then(res => setConnectionCount(res.data.length))
        .catch(() => {});
    }
  }, [user?.id]);

  return (
    <div className="w-64 space-y-4">
      <div className="card">
        <Link to="/profile" className="flex items-center space-x-3 mb-4">
          <img src={user?.avatar} alt={user?.name} className="w-16 h-16 rounded-full" />
          <div>
            <h3 className="font-semibold text-gray-900">{user?.name}</h3>
            <p className="text-sm text-gray-500">@{user?.username}</p>
          </div>
        </Link>
        <p className="text-sm text-gray-600 mb-4">{user?.bio}</p>
        <div className="border-t pt-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Connections</span>
            <span className="font-semibold text-blue-600">{connectionCount}</span>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold text-gray-900 mb-3">My Domains</h3>
        <div className="flex flex-wrap gap-2">
          {user?.domains?.map((domain, index) => (
            <span key={index} className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-xs font-medium">
              {domain}
            </span>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold text-gray-900 mb-3">Quick Links</h3>
        <div className="space-y-2">
          <Link to="/find-peers" className="block text-sm text-gray-600 hover:text-blue-600 transition">🔍 Find Peers</Link>
          <Link to="/messages" className="block text-sm text-gray-600 hover:text-blue-600 transition">💬 Messages</Link>
          <Link to="/groups" className="block text-sm text-gray-600 hover:text-blue-600 transition">👥 My Groups</Link>
          <Link to="/profile" className="block text-sm text-gray-600 hover:text-blue-600 transition">👤 My Profile</Link>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
