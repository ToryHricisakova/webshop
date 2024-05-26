import React, { useEffect, useState } from 'react';

export const handleLogout = () => {
  // Clear username from local storage
  localStorage.removeItem('username');
  // Refresh the page
  window.location.reload();
};

export const WelcomeMessage: React.FC = () => {
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    setUsername(storedUsername);
  }, []);

  return (
    <div>
      {username ? <h2>Welcome Back, {username}</h2> : <h2>Welcome</h2>}
    </div>
  );
};

export default WelcomeMessage;