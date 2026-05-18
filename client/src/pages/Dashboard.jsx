import { Users, DollarSign, Activity, TrendingUp, ArrowRight, FileText, Download } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useTenant } from '../hooks/useTenant';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const { organization, loading } = useTenant();
  const navigate = useNavigate();
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadReport = () => {
    setIsDownloading(true);
    toast.loading('Generating report...', { id: 'report' });

    setTimeout(() => {
      try {
        const data = [
          ['Metric', 'Value'],
          ['Organization Name', organization?.name || 'N/A'],
          ['Total Members', organization?.members?.length || 0],
          ['Current Plan', organization?.plan || 'Free'],
          ['Monthly Revenue', '$12,450'],
          ['Active Projects', '24'],
          ['Generated At', new Date().toLocaleString()]
        ];

        const csvContent = "data:text/csv;charset=utf-8," 
          + data.map(e => e.join(",")).join("\n");
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `${organization?.name || 'SaaS'}_Report.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        toast.success('Report downloaded successfully!', { id: 'report' });
      } catch (err) {
        toast.error('Failed to generate report', { id: 'report' });
      } finally {
        setIsDownloading(false);
      }
    }, 1500);
  };

  if (loading) return (
    <div className="flex h-[60vh] items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-inter">Welcome back, {user?.name}! 👋</h1>
          <p className="text-slate-500">Here's what's happening with {organization?.name} today.</p>
        </div>
        <button 
          onClick={handleDownloadReport}
          disabled={isDownloading}
          className="btn-primary flex items-center space-x-2"
        >
          {isDownloading ? <Activity className="animate-spin" size={18} /> : <FileText size={18} />}
          <span>{isDownloading ? 'Generating...' : 'Download Report'}</span>
        </button>
      </div>


      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<Users className="text-blue-600" />} label="Total Members" value={organization?.members?.length || 0} change="+12%" path="/admin" />
        <StatCard icon={<DollarSign className="text-green-600" />} label="Monthly Revenue" value="$12,450" change="+8.2%" path="/billing" />
        <StatCard icon={<Activity className="text-purple-600" />} label="Active Projects" value="24" change="-2.4%" path="/analytics/projects" />
        <StatCard icon={<TrendingUp className="text-orange-600" />} label="Conversion Rate" value="3.42%" change="+4.1%" path="/analytics/conversion" />
      </div>


      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Recent Activity</h3>
            <button 
              onClick={() => navigate('/analytics/activity')}
              className="text-sm text-primary-600 font-bold hover:underline"
            >
              View All
            </button>
          </div>

          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-xl transition-all group">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center text-primary-600 group-hover:scale-110 transition-transform">
                    <Activity size={20} />
                  </div>
                  <div>
                    <p className="font-medium">User action {i}</p>
                    <p className="text-xs text-slate-500">2 hours ago</p>
                  </div>
                </div>
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800/30">Success</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card flex flex-col">
          <h3 className="text-lg font-bold mb-4">Current Plan</h3>
          <div className="p-5 bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-2xl mb-6 shadow-lg shadow-primary-500/30">
            <p className="text-primary-100 text-xs font-bold uppercase tracking-widest">{organization?.plan} Plan</p>
            <p className="text-3xl font-bold mt-1">Active</p>
          </div>
          <div className="flex-1">
            <ul className="space-y-4 mb-8">
              <li className="flex items-center justify-between text-sm">
                <span className="text-slate-500 dark:text-slate-400">Team Size</span>
                <span className="font-bold">{organization?.members?.length} / {organization?.plan === 'free' ? '5' : organization?.plan === 'pro' ? '50' : 'Unlimited'} Users</span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <span className="text-slate-500 dark:text-slate-400">Support</span>
                <span className="font-bold">Priority Email</span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <span className="text-slate-500 dark:text-slate-400">Storage</span>
                <span className="font-bold">10GB</span>
              </li>
            </ul>
          </div>
          <button 
            onClick={() => navigate('/billing')}
            className="btn-secondary w-full flex items-center justify-center group"
          >
            <span>Upgrade Plan</span>
            <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, change, path }) => {
  const navigate = useNavigate();
  return (
    <div 
      onClick={() => path && navigate(path)}
      className={`card transition-all duration-300 ${path ? 'cursor-pointer hover:shadow-xl hover:-translate-y-1 group border-transparent hover:border-primary-500/50' : ''}`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-2.5 bg-slate-100 dark:bg-slate-700/50 rounded-xl group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20 group-hover:text-primary-600 transition-colors">
          {icon}
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${change.startsWith('+') ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}`}>
          {change}
        </span>
      </div>
      <p className="text-slate-500 text-sm font-medium group-hover:text-primary-500 transition-colors">{label}</p>
      <div className="flex items-center justify-between mt-1">
        <p className="text-2xl font-bold">{value}</p>
        {path && <ArrowRight size={16} className="text-slate-300 group-hover:text-primary-500 group-hover:translate-x-1 transition-all opacity-0 group-hover:opacity-100" />}
      </div>
    </div>
  );
};


export default Dashboard;

