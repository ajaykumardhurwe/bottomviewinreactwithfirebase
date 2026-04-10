import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Login from '../components/Auth/Login';
import Signup from '../components/Auth/Signup';
import ProfileView from '../components/Profile/ProfileView';

const More = () => {
  const { currentUser } = useAuth();
  const [showLogin, setShowLogin] = useState(true);

  if (currentUser) {
    return <ProfileView />;
  }

  return (
    <div className="flex items-center justify-center min-h-full bg-gradient-to-br from-blue-50 to-gray-100 p-4">
      {showLogin ? (
        <Login onToggleMode={() => setShowLogin(false)} />
      ) : (
        <Signup onToggleMode={() => setShowLogin(true)} />
      )}
    </div>
  );
};

export default More;
