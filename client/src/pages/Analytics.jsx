import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Users, Activity, BarChart3, PieChart, LineChart } from 'lucide-react';
import { motion } from 'framer-motion';

const Analytics = () => {
  const { type } = useParams();
  const navigate = useNavigate();

  const getDetails = () => {
    switch (type) {
      case 'projects':
        return {
          title: 'Project Analysis',
          icon: <Activity className="text-purple-600" />,
          stats: [
            { label: 'Completed', value: '18' },
            { label: 'In Progress', value: '4' },
            { label: 'On Hold', value: '2' }
          ]
        };
      case 'conversion':
        return {
          title: 'Conversion Insights',
          icon: <TrendingUp className="text-orange-600" />,
          stats: [
            { label: 'Visits', value: '12,450' },
            { label: 'Signups', value: '425' },
            { label: 'Conversion', value: '3.42%' }
          ]
        };
      case 'activity':
        return {
          title: 'Activity Logs',
          icon: <Activity className="text-blue-600" />,
          stats: [
            { label: 'Total Events', value: '1,284' },
            { label: 'Peak Time', value: '2:00 PM' },
            { label: 'Success Rate', value: '99.2%' }
          ]
        };

      default:
        return {
          title: 'Analytics Overview',
          icon: <BarChart3 className="text-blue-600" />,
          stats: []
        };
    }
  };

  const details = getDetails();

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-4">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold flex items-center space-x-3">
            <span>{details.icon}</span>
            <span>{details.title}</span>
          </h1>
          <p className="text-slate-500">Detailed performance and insights for your organization.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {details.stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 shadow-xl border-none"
          >
            <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
            <p className="text-3xl font-bold mt-2">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card h-80 flex flex-col items-center justify-center border-dashed border-2">
          <BarChart3 size={48} className="text-slate-300 mb-4" />
          <p className="text-slate-500 font-medium">Growth Chart Visualization</p>
          <p className="text-xs text-slate-400 mt-1">Connecting to live data stream...</p>
        </div>
        <div className="card h-80 flex flex-col items-center justify-center border-dashed border-2">
          <PieChart size={48} className="text-slate-300 mb-4" />
          <p className="text-slate-500 font-medium">Distribution Analysis</p>
          <p className="text-xs text-slate-400 mt-1">Calculating real-time segments...</p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
