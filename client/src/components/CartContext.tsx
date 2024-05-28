import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

// Define the type for the context value
type CartNumberContextType = {
  cartNumber: number;
  setCartNumber: React.Dispatch<React.SetStateAction<number>>;
  updateCartNumber: () => void; // Function to update the cart number
};

// Create the context with a default value of 0
const CartNumberContext = createContext<CartNumberContextType | undefined>(undefined);

// Create a provider component
const CartNumberProvider = ({ children }: { children: ReactNode }) => {
  const [cartNumber, setCartNumber] = useState<number>(0);
  const userId: number = parseInt(localStorage.getItem('userId') || '0');

  // Function to fetch the cart number from the API and update the context state
  const updateCartNumber = useCallback(() => {
    fetch(`http://localhost:3000/users/${userId}/cart`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json;charset=utf-8' }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        console.log(data);
        setCartNumber(data.length);
      })
      .catch(error => {
        console.error('There was an error fetching the cart data:', error);
      });
  }, []);

  return (
    <CartNumberContext.Provider value={{ cartNumber, setCartNumber, updateCartNumber }}>
      {children}
    </CartNumberContext.Provider>
  );
};

// Custom hook to use the CartNumberContext
const useCartNumber = () => {
  const context = useContext(CartNumberContext);
  if (context === undefined) {
    throw new Error('useCartNumber must be used within a CartNumberProvider');
  }
  return context;
};

export { CartNumberProvider, useCartNumber };