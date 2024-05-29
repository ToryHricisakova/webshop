import React, { useEffect, useState } from 'react';

export const CartMessage: React.FC = () => {

  const [firstName, setFirstName] = useState<string | null>(null);
  const userId: number = parseInt(localStorage.getItem('userId') || '0');

  if (userId != 0) {
  useEffect(() => {
    fetch(`http://localhost:3000/users/${userId}`, {
      method: 'GET',
      headers: {'Content-Type': 'application/json;charset=utf-8'}
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        setFirstName(data.firstName);
      })
  }, []);
  }

  return (
    <div>
      {firstName ? <h2>Hey {firstName}, this is your cart</h2> : <h2>This is your cart</h2>}
    </div>
  );
};

export default CartMessage;