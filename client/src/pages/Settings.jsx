import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useTenant } from '../hooks/useTenant';
import api from '../api/axios';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Camera, Check } from 'lucide-react';

const Settings = () => {
  const { user, setUser } = useAuth();
  const { organization } = useTenant();
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [customAvatarUrl, setCustomAvatarUrl] = useState('');

  const presetAvatars = [
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop',
    'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&h=150&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
  ];

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/users/profile', profileData);
      setUser({ ...user, ...res.data.data });
      toast.success('Profile updated');
    } catch (err) {
      toast.error('Failed to update profile');
    }
  };

  const handleAvatarChange = async (url) => {
    try {
      const res = await api.put('/users/profile', { avatar: url });
      setUser({ ...user, ...res.data.data });
      setIsAvatarModalOpen(false);
      toast.success('Avatar updated!');
    } catch (err) {
      toast.error('Failed to update avatar');
    }
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-slate-500">Manage your personal profile and organization preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <h3 className="font-bold text-lg">Profile</h3>
          <p className="text-sm text-slate-500 mt-1">Update your personal information and email address.</p>
        </div>
        <div className="md:col-span-2 card">
          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative group">
                <img 
                  src={user?.avatar && user.avatar !== 'default-avatar.png' ? user.avatar : `https://ui-avatars.com/api/?name=${user?.name}&background=random`} 
                  className="w-20 h-20 rounded-full border-2 border-primary-500 object-cover"
                  alt="Avatar"
                />
                <button 
                  type="button"
                  onClick={() => setIsAvatarModalOpen(true)}
                  className="absolute inset-0 flex items-center justify-center bg-black/40 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Camera size={20} />
                </button>
              </div>
              <button 
                type="button" 
                onClick={() => setIsAvatarModalOpen(true)}
                className="btn-secondary py-1.5 px-3 text-sm"
              >
                Change Avatar
              </button>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Full Name</label>
              <input 
                type="text" 
                className="input" 
                value={profileData.name} 
                onChange={(e) => setProfileData({...profileData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Email Address</label>
              <input 
                type="email" 
                className="input opacity-50" 
                value={profileData.email} 
                disabled
              />
              <p className="text-xs text-slate-500 mt-1">Email cannot be changed directly.</p>
            </div>
            <button type="submit" className="btn-primary py-2 px-6">Save Changes</button>
          </form>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-700 pt-8 md:col-span-1">
          <h3 className="font-bold text-lg text-red-600">Danger Zone</h3>
          <p className="text-sm text-slate-500 mt-1">Irreversible actions for your account.</p>
        </div>
        <div className="border-t border-slate-200 dark:border-slate-700 pt-8 md:col-span-2">
           <div className="card border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10">
              <h4 className="font-bold text-red-700 dark:text-red-400">Delete Account</h4>
              <p className="text-sm text-red-600 dark:text-red-500/80 mt-1 mb-4">
                Once you delete your account, there is no going back. Please be certain.
              </p>
              <button className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-700 transition-colors">
                Delete Account
              </button>
           </div>
        </div>
      </div>

      {/* Avatar Modal */}
      <AnimatePresence>
        {isAvatarModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAvatarModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                <h3 className="text-xl font-bold">Select an Avatar</h3>
                <button onClick={() => setIsAvatarModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
                  {presetAvatars.map((url, index) => (
                    <button 
                      key={index}
                      onClick={() => handleAvatarChange(url)}
                      className="relative group rounded-full overflow-hidden border-2 border-transparent hover:border-primary-500 transition-all"
                    >
                      <img src={url} alt={`Preset ${index}`} className="w-full h-full object-cover" />
                      {user?.avatar === url && (
                        <div className="absolute inset-0 bg-primary-500/40 flex items-center justify-center text-white">
                          <Check size={20} />
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Or use a custom image URL</label>
                  <div className="flex space-x-2">
                    <input 
                      type="text" 
                      className="input" 
                      placeholder="https://example.com/image.png"
                      value={customAvatarUrl}
                      onChange={(e) => setCustomAvatarUrl(e.target.value)}
                    />
                    <button 
                      onClick={() => handleAvatarChange(customAvatarUrl)}
                      disabled={!customAvatarUrl}
                      className="btn-primary"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Settings;

