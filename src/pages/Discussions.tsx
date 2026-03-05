import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { MessageSquare, Send, User } from 'lucide-react';
import { format } from 'date-fns';

export default function Discussions() {
  const { user, token } = useAuth();
  const [discussions, setDiscussions] = useState<any[]>([]);
  const [newTopic, setNewTopic] = useState('');
  const [newContent, setNewContent] = useState('');
  const [showForm, setShowForm] = useState(false);

  const fetchDiscussions = () => {
    fetch('/api/discussions')
      .then(res => res.json())
      .then(data => setDiscussions(data));
  };

  useEffect(() => {
    fetchDiscussions();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    const res = await fetch('/api/discussions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ topic: newTopic, content: newContent })
    });
    if (res.ok) {
      setNewTopic('');
      setNewContent('');
      setShowForm(false);
      fetchDiscussions();
    }
  };

  return (
    <div className="bg-[#f5f2ed] min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-serif font-bold text-[#1a1a1a]">Community Discussions</h1>
            <p className="text-[#1a1a1a]/60 mt-2">Share your thoughts and learn from others</p>
          </div>
          {user && (
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-[#5A5A40] text-white px-6 py-3 rounded-full font-medium hover:bg-[#4a4a35] transition-all"
            >
              Start Discussion
            </button>
          )}
        </header>

        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-white p-8 rounded-3xl border border-[#1a1a1a]/5 mb-12"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#1a1a1a]/70 mb-1">Topic</label>
                <input
                  type="text"
                  required
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#5A5A40] outline-none"
                  placeholder="What would you like to discuss?"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1a1a1a]/70 mb-1">Content</label>
                <textarea
                  required
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#5A5A40] outline-none"
                  placeholder="Share your thoughts..."
                />
              </div>
              <button
                type="submit"
                className="flex items-center space-x-2 bg-[#5A5A40] text-white px-6 py-3 rounded-xl font-medium"
              >
                <Send className="h-4 w-4" />
                <span>Post Discussion</span>
              </button>
            </form>
          </motion.div>
        )}

        <div className="space-y-6">
          {discussions.map((disc) => (
            <motion.div
              key={disc.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-3xl border border-[#1a1a1a]/5 hover:shadow-lg transition-all"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-[#f5f2ed] p-2 rounded-full">
                  <User className="h-5 w-5 text-[#5A5A40]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1a1a1a]">{disc.user_name}</p>
                  <p className="text-[10px] text-[#1a1a1a]/40 uppercase tracking-wider">
                    {format(new Date(disc.created_at), 'MMM dd, yyyy • HH:mm')}
                  </p>
                </div>
              </div>
              <h3 className="text-xl font-serif font-bold text-[#1a1a1a] mb-3">{disc.topic}</h3>
              <p className="text-[#1a1a1a]/70 leading-relaxed mb-6">{disc.content}</p>
              <div className="flex items-center space-x-4 text-sm text-[#1a1a1a]/40">
                <button className="flex items-center space-x-1 hover:text-[#5A5A40]">
                  <MessageSquare className="h-4 w-4" />
                  <span>Reply</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
