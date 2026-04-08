import { useEffect, useState } from 'react';

export default function CartMessage() {

  const [firstName, setFirstName] = useState<string | null>(null);
  const userId: number = parseInt(localStorage.getItem('userId') || '0');

  useEffect(() => {
    if (userId != 0) {
      return;
    }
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
  }, [userId]);

  return (
    <div>
      {firstName ? <h2>Hey {firstName}, this is your cart</h2> : <h2>This is your cart</h2>}
    </div>
  );
}