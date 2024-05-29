import React from 'react';
import { Product } from '../types/Product';

// Define the CartForm component
export const CartForm: React.FC = () => {
  return (
    <form className="cart-form form" action="/action_page.php">
      <div className="form-content">
        <h3>Billing Address</h3>
        <div>
          <label htmlFor="email">Full name</label>
          <input type="text" id="name" name="name"/>
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email"/>
        </div>
        <div className="row">
          <div className="form-element">
            <label htmlFor="address">Address</label>
            <input type="text" id="address" name="address"/>
          </div>
          <div>
            <label htmlFor="city">City</label>
            <input type="text" id="city" name="city"/>
          </div>
        </div>
        <div className="row">
          <div>
            <label htmlFor="city">State</label>
            <input type="text" id="state" name="state"/>
          </div>
          <div>
            <label htmlFor="city">Zip</label>
            <input type="text" id="zip" name="zip"/>
          </div>
        </div>
      </div>
      <div className="form-content">
        <h3>Payment</h3>
        <div>
          <label htmlFor="city">Name on Card</label>
          <input type="text" id="nameCard" name="nameCard"/>
        </div>
        <div>
          <label htmlFor="city">Credit card number</label>
          <input type="text" id="ccnum" name="cardnumber" placeholder="1111-2222-3333-4444"/>
        </div>
        <div>
          <label htmlFor="city">Exp</label>
          <div className="line">
            <input type="text" id="ccnum" name="cardnumber" placeholder="MM" style={{maxWidth: '50px'}}/> /
            <input type="text" id="ccnum" name="cardnumber" placeholder="YY" style={{maxWidth: '50px'}}/>
          </div>
        </div>
        <div>
          <label htmlFor="cvv">CVV</label>
          <input type="text" id="cvv" name="cvv" placeholder="352" className="form-control"/>
        </div>
      </div>
      <button>Buy now</button>
    </form>
  );
};

// Define props interface for CartItems component
interface CartItemsProps {
  items: Product[];
  deleteCartItem: (productId: number) => void;
  totalPrice: number;
}

// Define the CartItems component
export const CartItems: React.FC<CartItemsProps> = ({ items, deleteCartItem, totalPrice }) => {
  return (
    <div className="container">
      <h2>
        Your basket <span className="price" id="cartItemCount">({items.length} items)</span>
      </h2>
      <div className="cart-items">
        {items.length > 0 ? (
          items.map((item) => (
            <div key={item.id} className="cart-item">
              <img className="cart-image" src={item.imagePath} alt={item.name} style={{width: '100px', height: '100px'}}/>
              <div className="cart-item-details">
                <h2>{item.name}</h2>
                <p>Price: {item.price} DKK</p>
              </div>
              <button className="cart-delete-button" onClick={() => deleteCartItem(item.id)}>
                Delete
              </button>
            </div>
          ))
        ) : (
          <p>Your cart is empty.</p>
        )}
      </div>
      <p><b>Total price: </b><span className="price" style={{ color: 'rgb(4, 4, 4)' }}>{totalPrice} DKK</span></p>
    </div>
  );
};
