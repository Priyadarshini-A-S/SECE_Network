import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { domains } from '../mock/users';

const FindPeers = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [selectedDomain, setSelectedDomain] = useState('');
  const [connections, setConnections] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    loadUsers();
    loadConnections();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [selectedDomain, users]);

  const loadUsers = async () => {
    try {
      const response = await api.users.getAll();
      setUsers(response.data.filter(u => u.id !== user.id));
    } catch (error) {
      console.error('Failed to load users:', error);
    }
  };

  const loadConnections = async () => {
    try {
      const response = await api.connections.getConnections(user.id);
      setConnections(response.data.map(c => c.id));
    } catch (error) {
      console.error('Failed to load connections:', error);
    }
  };

  const filterUsers = () => {
    if (!selectedDomain) {
      setFilteredUsers(users);
    } else {
      setFilteredUsers(users.filter(u => u.domains.includes(selectedDomain)));
    }
  };

  const handleConnect = async (userId) => {
    try {
      await api.connections.request(user.id, userId);
      setConnections([...connections, userId]);
    } catch (error) {
      console.error('Failed to connect:', error);
    }
  };

  const getMutualInterests = (otherUser) => {
    return user.domains.filter(d => otherUser.domains.includes(d));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Peers</h1>
          <p className="text-gray-600">Connect with students who share your interests</p>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Domain</label>
          <select
            value={selectedDomain}
            onChange={(e) => setSelectedDomain(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option value="">All Domains</option>
            {domains.map(domain => (
              <option key={domain} value={domain}>{domain}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map(otherUser => {
            const mutualInterests = getMutualInterests(otherUser);
            const isConnected = connections.includes(otherUser.id);

            return (
              <div key={otherUser.id} className="card">
                <div className="flex items-start space-x-4">
                  <img
                    src={otherUser.avatar}
                    alt={otherUser.name}
                    className="w-16 h-16 rounded-full"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{otherUser.name}</h3>
                    <p className="text-sm text-gray-500">@{otherUser.username}</p>
                  </div>
                </div>

                <p className="mt-3 text-sm text-gray-700 line-clamp-2">{otherUser.bio}</p>

                <div className="mt-4">
                  <p className="text-xs font-medium text-gray-500 mb-2">Domains</p>
                  <div className="flex flex-wrap gap-2">
                    {otherUser.domains.map(domain => (
                      <span
                        key={domain}
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          mutualInterests.includes(domain)
                            ? 'bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {domain}
                      </span>
                    ))}
                  </div>
                </div>

                {mutualInterests.length > 0 && (
                  <div className="mt-3 text-xs text-blue-600">
                    🤝 {mutualInterests.length} mutual interest{mutualInterests.length > 1 ? 's' : ''}
                  </div>
                )}

                <div className="mt-4">
                  <p className="text-xs font-medium text-gray-500 mb-2">Skills</p>
                  <div className="flex flex-wrap gap-1">
                    {otherUser.skills.slice(0, 4).map((skill, idx) => (
                      <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleConnect(otherUser.id)}
                  disabled={isConnected}
                  className={`mt-4 w-full py-2 rounded-lg font-medium transition ${
                    isConnected
                      ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                      : 'btn-primary'
                  }`}
                >
                  {isConnected ? 'Connected' : 'Connect'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FindPeers;
