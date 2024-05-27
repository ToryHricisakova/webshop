import React, { useEffect, useState } from 'react';
import { Product } from '../types/Product';
import { CartForm, CartItems } from '../components/CartComponents'; // Adjusted import path

const Cart: React.FC = () => {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const userId = 1; // Hardcoded user ID for testing

  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const response = await fetch(`http://localhost:3000/users/${userId}/cart`);
        if (!response.ok) {
          throw new Error('Failed to fetch cart items');
        }
        const data: Product[] = await response.json();
        setItems(data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCartItems();
  }, [userId]);

  const deleteCartItem = async (productId: number) => {
    try {
      const response = await fetch(`http://localhost:3000/users/${userId}/product/${productId}`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        throw new Error('Failed to delete cart item');
      }
      setItems(items.filter(item => item.id !== productId));
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const calculateTotalPrice = () => {
    return items.reduce((total, item) => total + item.price, 0);
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <div className="cartRow row">
        <CartForm />
        <CartItems 
          items={items} 
          deleteCartItem={deleteCartItem} 
          totalPrice={calculateTotalPrice()} 
        />
      </div>
    </div>
  );
};

export default Cart;
