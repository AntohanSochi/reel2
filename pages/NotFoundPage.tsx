
import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import Button from '../components/Button';

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-4">
      <Icon name="logo" className="w-24 h-24 brand-gradient-text opacity-50"/>
      <h1 className="text-6xl font-extrabold mt-8 brand-gradient-text">404</h1>
      <p className="text-2xl font-semibold mt-2 text-white">Page Not Found</p>
      <p className="text-lg text-[var(--muted)] mt-2">
        The cosmic dust has settled in the wrong place. Let's get you back on track.
      </p>
      <Link to="/home" className="mt-8 w-full max-w-xs">
        <Button>
          Return to Home
        </Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
