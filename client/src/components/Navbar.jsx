import { Bell, Search, Sun, Moon, LayoutDashboard, CreditCard, Settings as SettingsIcon, Shield, X, MessageSquare, UserPlus, Info } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(localStorage.getItem('theme') === 'dark');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const searchInputRef = useRef(null);
  const notificationRef = useRef(null);

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New Member Joined', message: 'Sarah joined your organization.', time: '2 hours ago', icon: <UserPlus size={16} />, unread: true },
    { id: 2, title: 'Invoice Paid', message: 'Your Dec 1, 2023 invoice was paid.', time: '1 day ago', icon: <CreditCard size={16} />, unread: false },
    { id: 3, title: 'Security Alert', message: 'New login from Chrome on Windows.', time: '3 days ago', icon: <Shield size={16} />, unread: true },
  ]);

  const unreadCount = notifications.filter(n => n.unread).length;

  const navigationLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={16} /> },
    { name: 'Billing', path: '/billing', icon: <CreditCard size={16} /> },
    { name: 'Settings', path: '/settings', icon: <SettingsIcon size={16} /> },
    { name: 'Admin Panel', path: '/admin', icon: <Shield size={16} />, adminOnly: true },
  ];

  const filteredLinks = navigationLinks.filter(link => {
    if (link.adminOnly && user?.role !== 'admin' && user?.role !== 'superadmin') return false;
    return link.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setIsSearchFocused(false);
        setIsNotificationsOpen(false);
        searchInputRef.current?.blur();
      }
    };

    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setIsNotificationsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  return (
    <header className="h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-6 flex items-center justify-between sticky top-0 z-50">
      <div className="relative flex items-center w-96">
        <div className={`flex items-center bg-slate-100 dark:bg-slate-700 px-3 py-1.5 rounded-xl w-full transition-all border-2 ${isSearchFocused ? 'border-primary-500 bg-white dark:bg-slate-800 ring-4 ring-primary-500/10' : 'border-transparent'}`}>
          <Search size={18} className={`${isSearchFocused ? 'text-primary-500' : 'text-slate-400'}`} />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search... (Press '/' to focus)"
            className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-full outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="text-slate-400 hover:text-slate-600">
              <X size={14} />
            </button>
          )}
        </div>

        {/* Search Results Dropdown */}
        <AnimatePresence>
          {isSearchFocused && searchQuery && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden py-2"
            >
              <p className="px-4 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Quick Navigation</p>
              {filteredLinks.length > 0 ? (
                filteredLinks.map((link) => (
                  <button
                    key={link.path}
                    onMouseDown={() => {
                      navigate(link.path);
                      setSearchQuery('');
                      setIsSearchFocused(false);
                    }}
                    className="w-full px-4 py-2 flex items-center space-x-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-sm transition-colors text-left"
                  >
                    <span className="text-slate-400">{link.icon}</span>
                    <span className="font-medium">{link.name}</span>
                  </button>
                ))
              ) : (
                <p className="px-4 py-3 text-sm text-slate-500 text-center">No results found for "{searchQuery}"</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center space-x-4">
        <button 
          onClick={() => setIsDark(!isDark)}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full text-slate-600 dark:text-slate-400 transition-colors"
          title="Toggle Theme"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <div className="relative" ref={notificationRef}>
          <button 
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className={`p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full text-slate-600 dark:text-slate-400 relative transition-colors ${isNotificationsOpen ? 'bg-slate-100 dark:bg-slate-700' : ''}`} 
            title="Notifications"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full border-2 border-white dark:border-slate-800 flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {isNotificationsOpen && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50"
              >
                <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between bg-slate-50/50 dark:bg-slate-700/20">
                  <h3 className="font-bold">Notifications</h3>
                  <button onClick={markAllAsRead} className="text-xs text-primary-600 hover:underline font-bold">Mark all as read</button>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.length > 0 ? (
                    notifications.map((n) => (
                      <div key={n.id} className={`p-4 border-b border-slate-50 dark:border-slate-700/50 flex space-x-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors cursor-pointer ${n.unread ? 'bg-primary-50/30 dark:bg-primary-900/10' : ''}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${n.unread ? 'bg-primary-100 text-primary-600' : 'bg-slate-100 text-slate-500'}`}>
                          {n.icon}
                        </div>
                        <div className="flex-1">
                          <p className={`text-sm ${n.unread ? 'font-bold' : 'font-medium'}`}>{n.title}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{n.message}</p>
                          <p className="text-[10px] text-slate-400 mt-1">{n.time}</p>
                        </div>
                        {n.unread && <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>}
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center text-slate-500">
                      <Bell size={40} className="mx-auto mb-2 opacity-20" />
                      <p className="text-sm">No notifications yet</p>
                    </div>
                  )}
                </div>
                <div className="p-3 text-center border-t border-slate-100 dark:border-slate-700">
                  <button className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">View all notifications</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-slate-200 dark:border-slate-700">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold">{user?.name}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{user?.role}</p>
          </div>
          <img
            src={user?.avatar && user.avatar !== 'default-avatar.png' ? user.avatar : `https://ui-avatars.com/api/?name=${user?.name}&background=random`}
            alt="User"
            className="w-10 h-10 rounded-full border-2 border-primary-500 object-cover shadow-sm"
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;


