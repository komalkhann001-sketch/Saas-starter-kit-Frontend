import { Check } from 'lucide-react';
import api from '../api/axios';
import { toast } from 'react-hot-toast';

const PricingCard = ({ plan, currentPlan, orgId }) => {
  const isCurrent = currentPlan === plan.name.toLowerCase();

  const handleUpgrade = async () => {
    if (isCurrent) return;
    
    try {
      const res = await api.post('/billing/checkout', {
        planId: plan._id,
        orgId
      });
      window.location.href = res.data.url;
    } catch (err) {
      toast.error('Failed to initiate checkout');
    }
  };

  return (
    <div className={`card flex flex-col h-full ${plan.name === 'Pro' ? 'ring-2 ring-primary-500 scale-105' : ''}`}>
      <div className="mb-8">
        <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
        <div className="flex items-baseline">
          <span className="text-4xl font-extrabold">${plan.price}</span>
          <span className="text-slate-500 dark:text-slate-400 ml-1">/month</span>
        </div>
      </div>

      <ul className="flex-1 space-y-4 mb-8">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <Check className="text-green-500 mt-1 mr-2" size={18} />
            <span className="text-slate-600 dark:text-slate-300">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={handleUpgrade}
        disabled={isCurrent}
        className={`w-full py-3 rounded-lg font-bold transition-all ${
          isCurrent
            ? 'bg-slate-100 text-slate-400 cursor-default dark:bg-slate-700 dark:text-slate-500'
            : 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-500/25'
        }`}
      >
        {isCurrent ? 'Current Plan' : `Get ${plan.name}`}
      </button>
    </div>
  );
};

export default PricingCard;
