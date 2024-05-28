import React from 'react';
import { Product } from '../types/Product';

// Define the CartForm component
export const CartForm: React.FC = () => {
  return (
    <div className="col-50 col-md-6">
      <div className="containerCart container">
        <form action="/action_page.php">
          <div className="row">
            <div className="col-50">
              <h3>Billing Address</h3>
              <label htmlFor="fname"><i className="fa fa-user"></i> Full Name</label>
              <input type="text" id="fname" name="firstname" placeholder="John M. Doe" className="form-control" />
              <label htmlFor="email"><i className="fa fa-envelope"></i> Email</label>
              <input type="text" id="email" name="email" placeholder="john@example.com" className="form-control" />
              <label htmlFor="adr"><i className="fa fa-address-card-o"></i> Address</label>
              <input type="text" id="adr" name="address" placeholder="542 W. 15th Street" className="form-control" />
              <label htmlFor="city"><i className="fa fa-institution"></i> City</label>
              <input type="text" id="city" name="city" placeholder="New York" className="form-control" />

              <div className="row">
                <div className="col-50">
                  <label htmlFor="state">State</label>
                  <input type="text" id="state" name="state" placeholder="NY" className="form-control" />
                </div>
                <div className="col-50">
                  <label htmlFor="zip">Zip</label>
                  <input type="text" id="zip" name="zip" placeholder="10001" className="form-control" />
                </div>
              </div>
            </div>
            <div className="col-50">
              <h3>Payment</h3>
              <label htmlFor="fname">Accepted Cards</label>
              <div className="icon-container">
                <i className="fa fa-cc-visa" style={{ color: 'navy' }}></i>
                <i className="fa fa-cc-amex" style={{ color: 'blue' }}></i>
                <i className="fa fa-cc-mastercard" style={{ color: 'red' }}></i>
                <i className="fa fa-cc-discover" style={{ color: 'orange' }}></i>
              </div>
              <label htmlFor="cname">Name on Card</label>
              <input type="text" id="cname" name="cardname" placeholder="John More Doe" className="form-control" />
              <label htmlFor="ccnum">Credit card number</label>
              <input type="text" id="ccnum" name="cardnumber" placeholder="1111-2222-3333-4444" className="form-control" />
              <label htmlFor="expmonth">Exp Month</label>
              <input type="text" id="expmonth" name="expmonth" placeholder="September" className="form-control" />

              <div className="row">
                <div className="col-50">
                  <label htmlFor="expyear">Exp Year</label>
                  <input type="text" id="expyear" name="expyear" placeholder="2022" className="form-control" />
                </div>
                <div className="col-50">
                  <label htmlFor="cvv">CVV</label>
                  <input type="text" id="cvv" name="cvv" placeholder="352" className="form-control" />
                </div>
              </div>
            </div>
          </div>
          <label>
            <input type="checkbox" checked={true} name="sameadr" /> Billing address same as shipping
          </label>
          <input type="submit" value="Continue to checkout" className="btn btn-primary" />
        </form>
      </div>
    </div>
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
    <div className="col-50 col-md-6">
      <div className="containerCart container">
        <h2>
          <div id="userInfoCart"></div>
          Cart
          <span className="price" style={{ color: 'black' }}>
            <i className="fa fa-shopping-cart"></i>
            <b> <span id="cartItemCount">{items.length}</span></b>
          </span>
        </h2>
        <hr />
        <div id="cartItems">
          {items.length > 0 ? (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-details">
                  <h2>{item.name}</h2>
                  <p>Price: {item.price} DKK</p>
                  <img src={item.imagePath} alt={item.name} style={{ width: '100px', height: '100px' }} />
                </div>
                <button className="btn btn-danger" onClick={() => deleteCartItem(item.id)}>
                  Delete
                </button>
              </div>
            ))
          ) : (
            <p>Your cart is empty.</p>
          )}
        </div>
        <hr />
        <p><b>Total price </b><span className="price" style={{ color: 'rgb(4, 4, 4)' }}>{totalPrice} DKK</span></p>
      </div>
    </div>
  );
};
