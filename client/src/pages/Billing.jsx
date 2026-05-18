import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import { useTenant } from '../hooks/useTenant';
import PricingCard from '../components/PricingCard';
import { toast } from 'react-hot-toast';
import { FileDown, Download, CheckCircle2 } from 'lucide-react';

const Billing = () => {
  const { organization, loading: orgLoading } = useTenant();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const selectedPlanFromUrl = searchParams.get('plan');

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await api.get('/plans');
        const allPlans = res.data.data;
        setPlans(allPlans);
        
        // Wait for organization to be available before auto-triggering
        if (selectedPlanFromUrl && selectedPlanFromUrl !== 'free' && !orgLoading && organization) {
          const targetPlan = allPlans.find(p => 
            p.name.toLowerCase() === selectedPlanFromUrl.toLowerCase() || 
            p.slug === selectedPlanFromUrl.toLowerCase()
          );
          
          if (targetPlan) {
            handleAutoUpgrade(targetPlan._id);
          }
        }
      } catch (err) {
        console.error('Failed to fetch plans');
      } finally {
        setLoading(false);
      }
    };

    if (!orgLoading) {
      fetchPlans();
    }
  }, [selectedPlanFromUrl, orgLoading, organization?._id]);

  const handleAutoUpgrade = async (planId) => {
    // Avoid double triggering
    if (window.isRedirecting) return;
    window.isRedirecting = true;

    try {
      toast.loading('Redirecting to secure payment...', { id: 'checkout' });
      const res = await api.post('/billing/checkout', {
        planId,
        orgId: organization?._id
      });
      window.location.href = res.data.url;
    } catch (err) {
      window.isRedirecting = false;
      toast.error('Failed to initiate checkout. Please try again.', { id: 'checkout' });
    }
  };



  const handleDownloadPDF = (invoiceDate, amount) => {
    toast.loading(`Generating invoice for ${invoiceDate}...`, { id: 'invoice-pdf' });
    
    setTimeout(() => {
      try {
        const dummyContent = `
========================================
           INVOICE REPORT
========================================
Organization: ${organization?.name || 'SaaS Kit'}
Date:         ${invoiceDate}
Amount:       ${amount}
Status:       PAID
========================================
Thank you for your business!
        `;
        const blob = new Blob([dummyContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Invoice_${invoiceDate.replace(/ /g, '_')}.txt`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        
        toast.success('Invoice downloaded successfully!', { id: 'invoice-pdf' });
      } catch (err) {
        toast.error('Failed to download invoice', { id: 'invoice-pdf' });
      }
    }, 1500);
  };


  if (orgLoading || loading) return (
    <div className="flex h-[60vh] items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Billing & Subscription</h1>
        <p className="text-slate-500">Manage your organization's subscription and billing details.</p>
      </div>

      <div className="rounded-2xl p-8 flex items-center justify-between bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-xl shadow-primary-500/20 border-none">
        <div>
          <p className="text-primary-100/80 text-sm font-bold uppercase tracking-widest">Current Subscription</p>
          <h2 className="text-4xl font-extrabold mt-2 capitalize tracking-tight">{organization?.plan} Plan</h2>
        </div>
        <div className="text-right">
          <p className="text-primary-100/80 text-sm font-bold uppercase tracking-widest">Status</p>
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-sm font-bold mt-2 border border-white/10">
             <CheckCircle2 size={14} className="mr-2" /> Active
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <PricingCard 
            key={plan._id} 
            plan={plan} 
            currentPlan={organization?.plan}
            orgId={organization?._id}
          />
        ))}
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold">Payment History</h3>
          <button className="text-sm text-primary-600 font-bold flex items-center hover:underline">
            <Download size={14} className="mr-1" /> Export All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="pb-4 font-semibold text-sm uppercase tracking-wider text-slate-400">Date</th>
                <th className="pb-4 font-semibold text-sm uppercase tracking-wider text-slate-400">Amount</th>
                <th className="pb-4 font-semibold text-sm uppercase tracking-wider text-slate-400">Status</th>
                <th className="pb-4 font-semibold text-sm uppercase tracking-wider text-slate-400 text-right">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr className="group">
                <td className="py-4 text-sm font-medium">Dec 1, 2023</td>
                <td className="py-4 text-sm font-bold">$29.00</td>
                <td className="py-4">
                  <span className="px-2.5 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 text-xs font-bold rounded-full border border-green-200 dark:border-green-800/30">Paid</span>
                </td>
                <td className="py-4 text-right">
                  <button 
                    onClick={() => handleDownloadPDF('Dec 1, 2023', '$29.00')}
                    className="inline-flex items-center text-primary-600 text-sm font-bold hover:text-primary-700 transition-colors"
                  >
                    <FileDown size={16} className="mr-1" />
                    <span>Download Invoice</span>
                  </button>

                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Billing;

