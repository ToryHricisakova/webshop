import React, { useEffect, useState } from 'react';

export const handleLogout = () => {
  // Clear username from local storage
  localStorage.removeItem('username');
  // Refresh the page
  window.location.reload();
};

export const WelcomeMessage: React.FC = () => {
  const [firstName, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const storedFirstname = localStorage.getItem('firstName');
    setUsername(storedFirstname);
  }, []);

  return (
    <div>
      {firstName ? <h2>Welcome Back, {firstName}</h2> : <h2>Welcome</h2>}
    </div>
  );
};

export default WelcomeMessage;