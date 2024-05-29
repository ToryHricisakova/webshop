import React, { useEffect, useState } from 'react';
import { Product } from '../types/Product';
import { CartForm, CartItems } from '../components/CartComponents';
import { useCartNumber } from "../components/CartContext";
import CartMessage from '../components/CartMessage';

const Cart: React.FC = () => {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const userId: number = parseInt(localStorage.getItem('userId') || '0');
  const { updateCartNumber } = useCartNumber();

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

  useEffect(() => {
    fetchCartItems();
  }, [userId]);

  useEffect(() => {
    updateCartNumber();
  }, [items, updateCartNumber]);

  const deleteCartItem = async (productId: number) => {
    try {
      const response = await fetch(`http://localhost:3000/users/${userId}/product/${productId}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Failed to delete cart item');
      }

      // After successful deletion, fetch the updated list of items
      fetchCartItems();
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
        <CartMessage/>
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
