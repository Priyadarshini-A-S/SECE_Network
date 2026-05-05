import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const groupTypeColors = {
  HACKATHON: 'bg-orange-100 text-orange-700',
  PAPER_PRESENTATION: 'bg-blue-100 text-blue-700',
  PROJECT: 'bg-green-100 text-green-700'
};

const Groups = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    api.groups.getMyGroups()
      .then(res => {
        setGroups(res.data);
        if (id) {
          const found = res.data.find(g => g.id === id);
          if (found) selectGroup(found);
        } else if (res.data.length > 0) {
          selectGroup(res.data[0]);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const selectGroup = async (group) => {
    setSelectedGroup(group);
    try {
      const res = await api.groups.getMessages(group.id);
      setMessages(res.data);
    } catch (err) {
      console.error(err);
      setMessages([]);
    }
  };

  const handleSend = async () => {
    if (!newMessage.trim() || !selectedGroup) return;
    try {
      const res = await api.groups.sendMessage(selectedGroup.id, newMessage);
      setMessages(prev => [...prev, res.data]);
      setNewMessage('');
    } catch (err) { console.error(err); }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden" style={{ height: 'calc(100vh - 140px)' }}>
          <div className="flex h-full">

            {/* Left Panel — Groups List */}
            <div className="w-80 border-r border-gray-200 flex flex-col">
              <div className="p-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">My Groups</h2>
                <p className="text-xs text-gray-500 mt-1">Teams from teammate matching</p>
              </div>

              <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
                {loading ? (
                  <div className="flex items-center justify-center h-32">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  </div>
                ) : groups.length === 0 ? (
                  <div className="p-6 text-center text-gray-500">
                    <p className="text-3xl mb-2">👥</p>
                    <p className="text-sm font-medium">No groups yet</p>
                    <p className="text-xs mt-1">Accept teammate requests to create a group</p>
                  </div>
                ) : (
                  groups.map(group => (
                    <button
                      key={group.id}
                      onClick={() => { selectGroup(group); navigate(`/groups/${group.id}`); }}
                      className={`w-full p-4 text-left hover:bg-gray-50 transition ${selectedGroup?.id === group.id ? 'bg-blue-50 border-l-4 border-blue-600' : ''}`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold text-gray-900 text-sm truncate">{group.name}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ml-2 shrink-0 ${groupTypeColors[group.groupType] || 'bg-gray-100 text-gray-600'}`}>
                          {group.groupType?.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">{group.members?.length} members</p>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Right Panel — Group Chat */}
            <div className="flex-1 flex flex-col">
              {selectedGroup ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-gray-900">{selectedGroup.name}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${groupTypeColors[selectedGroup.groupType] || 'bg-gray-100 text-gray-600'}`}>
                          {selectedGroup.groupType?.replace('_', ' ')}
                        </span>
                        <span className="text-xs text-gray-500">{selectedGroup.members?.length} members</span>
                      </div>
                    </div>
                    {/* Members Avatars */}
                    <div className="flex -space-x-2">
                      {selectedGroup.members?.slice(0, 5).map(m => (
                        <img
                          key={m.id}
                          src={m.user.avatar}
                          alt={m.user.name}
                          title={`${m.user.name} (${m.role})`}
                          className="w-8 h-8 rounded-full border-2 border-white"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Members Bar */}
                  <div className="px-4 py-2 bg-gray-50 border-b border-gray-100 flex items-center space-x-3 overflow-x-auto">
                    {selectedGroup.members?.map(m => (
                      <div key={m.id} className="flex items-center space-x-1 shrink-0">
                        <img src={m.user.avatar} alt={m.user.name} className="w-5 h-5 rounded-full" />
                        <span className="text-xs text-gray-600">{m.user.name}</span>
                        {m.role === 'ADMIN' && <span className="text-xs text-purple-600 font-medium">(Admin)</span>}
                      </div>
                    ))}
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.length === 0 ? (
                      <div className="flex items-center justify-center h-full text-gray-400">
                        <div className="text-center">
                          <p className="text-4xl mb-2">💬</p>
                          <p className="text-sm">No messages yet. Say hello to your team!</p>
                        </div>
                      </div>
                    ) : (
                      messages.map(msg => {
                        const isMine = msg.senderId === user?.id;
                        return (
                          <div key={msg.id} className={`flex items-end space-x-2 ${isMine ? 'flex-row-reverse space-x-reverse' : ''}`}>
                            <img
                              src={msg.senderAvatar}
                              alt={msg.senderName}
                              className="w-7 h-7 rounded-full shrink-0"
                            />
                            <div className={`max-w-xs lg:max-w-md ${isMine ? 'items-end' : 'items-start'} flex flex-col`}>
                              {!isMine && (
                                <p className="text-xs text-gray-500 mb-1 ml-1">{msg.senderName}</p>
                              )}
                              <div className={`px-4 py-2 rounded-2xl ${isMine ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-sm' : 'bg-gray-100 text-gray-900 rounded-bl-sm'}`}>
                                <p className="text-sm">{msg.text}</p>
                              </div>
                              <p className={`text-xs mt-1 ${isMine ? 'text-gray-400 text-right' : 'text-gray-400'}`}>
                                {formatTime(msg.timestamp)}
                              </p>
                            </div>
                          </div>
                        );
                      })
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-gray-200">
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={newMessage}
                        onChange={e => setNewMessage(e.target.value)}
                        onKeyPress={e => e.key === 'Enter' && handleSend()}
                        placeholder={`Message ${selectedGroup.name}...`}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      />
                      <button
                        onClick={handleSend}
                        disabled={!newMessage.trim()}
                        className="btn-primary disabled:opacity-50"
                      >
                        Send
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-gray-400">
                  <div className="text-center">
                    <p className="text-5xl mb-4">👥</p>
                    <p className="text-lg font-medium text-gray-600">Select a group to start chatting</p>
                    <p className="text-sm mt-1">Groups are created when you accept teammate requests</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Groups;
