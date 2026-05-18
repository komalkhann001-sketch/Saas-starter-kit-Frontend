import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { motion } from 'framer-motion';

const Register = () => {
  const [searchParams] = useSearchParams();
  const selectedPlan = searchParams.get('plan');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    orgName: '',
  });
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await register(formData);
    if (success) {
      if (selectedPlan && selectedPlan !== 'free') {
        navigate('/billing');
      } else {
        navigate('/dashboard');
      }
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link to="/" className="text-3xl font-extrabold text-primary-600">SaaS Kit</Link>
          <h2 className="text-2xl font-bold mt-6">Create your account</h2>
          <p className="text-slate-500 mt-2">
            {selectedPlan && selectedPlan !== 'free' 
              ? `You're signing up for the ${selectedPlan.charAt(0).toUpperCase() + selectedPlan.slice(1)} Plan` 
              : 'Start your 14-day free trial today'}
          </p>
        </div>


        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Full Name</label>
              <input
                type="text"
                name="name"
                className="input"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Email Address</label>
              <input
                type="email"
                name="email"
                className="input"
                placeholder="name@company.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Organization Name</label>
              <input
                type="text"
                name="orgName"
                className="input"
                placeholder="Acme Corp"
                value={formData.orgName}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Password</label>
              <input
                type="password"
                name="password"
                className="input"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn-primary w-full py-3 mt-2">
              Create Account
            </button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white dark:bg-slate-800 text-slate-500">Or sign up with</span>
            </div>
          </div>

          <button 
            onClick={() => window.location.href = '/api/auth/google'}
            className="w-full flex items-center justify-center space-x-2 py-3 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            <img src="https://www.svgrepo.com/show/355037/google.svg" className="w-5 h-5" alt="Google" />
            <span>Google</span>
          </button>
        </div>

        <p className="text-center mt-8 text-sm text-slate-600 dark:text-slate-400">
          Already have an account? <Link to={`/login${selectedPlan ? `?plan=${selectedPlan}` : ''}`} className="text-primary-600 font-bold hover:underline">Log In</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
