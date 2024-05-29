import React, { useEffect, useState } from 'react';

export const CartMessage: React.FC = () => {
  const [firstName, setFirstName] = useState<string | null>(null);

  useEffect(() => {
    const storedFirstName = localStorage.getItem('firstName');
    setFirstName(storedFirstName);
  }, []);

  return (
    <div>
      {firstName ? <h3>Hey {firstName}, this is your cart ⬇️</h3> : <h3>This is your cart ⬇️</h3>}
    </div>
  );
};

export default CartMessage;