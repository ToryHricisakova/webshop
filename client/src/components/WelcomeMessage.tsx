import React, { useEffect, useState } from 'react';

export const handleLogout = () => {
  // Clear username from local storage
  localStorage.removeItem('firstName');
  // Refresh the page
  window.location.reload();
};

export const WelcomeMessage: React.FC = () => {
  const [firstName, setFirstName] = useState<string | null>(null);

  useEffect(() => {
    const storedFirstName = localStorage.getItem('firstName');
    setFirstName(storedFirstName);
  }, []);

  return (
    <div>
      {firstName ? <h2>Welcome Back, {firstName} </h2> : <h2>Welcome</h2>}
    </div>
  );
};

export default WelcomeMessage;