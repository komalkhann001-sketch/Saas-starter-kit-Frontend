import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 p-6 text-center">
      <h1 className="text-9xl font-extrabold text-primary-600 opacity-20">404</h1>
      <div className="relative -top-20">
        <h2 className="text-3xl font-bold mb-4">Page Not Found</h2>
        <p className="text-slate-500 max-w-md mb-8">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn-primary px-8">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
