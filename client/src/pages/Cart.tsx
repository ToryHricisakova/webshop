import React, { useEffect, useState } from 'react';
import { Product } from '../types/Product';
import { CartForm, CartItems } from '../components/CartComponents';
import { useCartNumber } from "../components/CartContext";

const Cart: React.FC = () => {
  // State hooks for cart items and loading status
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const userId: number = parseInt(localStorage.getItem('userId') || '0');
  const { updateCartNumber } = useCartNumber();

  // useEffect hook to fetch cart items on component mount
  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const response = await fetch(`http://localhost:3000/users/${userId}/cart`);
        if (!response.ok) {
          throw new Error('Failed to fetch cart items');
        }
        const data: Product[] = await response.json();
        setItems(data); // Set fetched items to state
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false); // Set loading to false once fetching is done
      }
    };

    fetchCartItems(); // Call the fetch function
  }, [userId]); // Dependency array to re-run effect if userId changes

  // Effect to update cart number whenever items change
  useEffect(() => {
    updateCartNumber();
  }, [items, updateCartNumber]);

  // Function to delete a cart item
  const deleteCartItem = async (productId: number) => {
    try {
      const response = await fetch(`http://localhost:3000/users/${userId}/product/${productId}`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        throw new Error('Failed to delete cart item');
      }
      setItems(items.filter(item => item.id !== productId)); // Remove deleted item from state
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  // Function to calculate the total price of cart items
  const calculateTotalPrice = () => {
    return items.reduce((total, item) => total + item.price, 0);
  };

  // Display loading message if data is being fetched
  if (loading) {
    return <p>Loading...</p>;
  }

  // Render the Cart component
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
