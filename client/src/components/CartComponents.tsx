import React from 'react';
import { Product } from '../types/Product';

export const CartForm: React.FC = () => {
  return (
    <div className="col-50 col-md-6">
      <div className="containerCart container">
        <form action="/action_page.php">
          <div className="cartRow row">
            <div className="col-100 col-12">
              <h2>Name and address</h2>
              <div className="cartRow row">
                <div className="col-md-6 input-icon-container">
                  <i className="fa fa-envelope icon"></i>
                  <input type="text" id="email" name="email" placeholder="E-mail" className="form-control" />
                </div>
                <div className="col-md-6 input-icon-container">
                  <i className="fa fa-phone icon"></i>
                  <input type="text" id="phone" name="phonenr" placeholder="Phone nr." className="form-control" />
                </div>
              </div>
              <div className="cartRow row">
                <div className="col-md-6 input-icon-container">
                  <i className="fa fa-user icon"></i>
                  <input type="text" id="fname" name="firstname" placeholder="First name" className="form-control" />
                </div>
                <div className="col-md-6 input-icon-container">
                  <i className="fa fa-user icon"></i>
                  <input type="text" id="lname" name="lastname" placeholder="Last name" className="form-control" />
                </div>
              </div>
              <div className="cartRow row">
                <div className="col-md-6 input-icon-container">
                  <i className="fa fa-address-card-o icon"></i>
                  <input type="text" id="adr" name="address" placeholder="Address" className="form-control" />
                </div>
                <div className="col-md-3 input-icon-container">
                  <i className="fa fa-map-marker icon"></i>
                  <input type="text" id="city" name="city" placeholder="City" className="form-control" />
                </div>
                <div className="col-md-3 input-icon-container">
                  <i className="fa fa-map-pin icon"></i>
                  <input type="text" id="zip" name="zip" placeholder="Zip code" className="form-control" />
                </div>
              </div>
              <hr />
            </div>
            <div className="col-100 col-12">
              <h2>Payment details</h2>
              <div className="cartRow row">
                <div className="col-50 col-md-6 input-icon-container">
                  <i className="fa fa-user icon"></i>
                  <input type="text" id="cname" name="cardname" placeholder="Name on card" className="form-control" />
                </div>
                <div className="col-50 col-md-6 input-icon-container">
                  <i className="fa fa-credit-card icon"></i>
                  <input type="text" id="ccnum" name="cardnumber" placeholder="1111-2222-3333-4444" className="form-control" />
                </div>
              </div>
              <div className="cartRow row">
                <div className="col-50 col-md-6 input-icon-container">
                  <i className="fa fa-calendar icon"></i>
                  <input type="text" id="expdate" name="expdate" placeholder="Expiration date (XX/XX)" className="form-control" />
                </div>
                <div className="col-50 col-md-6 input-icon-container">
                  <i className="fa fa-lock icon"></i>
                  <input type="text" id="cvv" name="cvv" placeholder="CVV" className="form-control" />
                </div>
              </div>
            </div>
          </div>
          <label>
            <input type="checkbox" checked={true} name="sameadr" />
            Billing address same as shipping
          </label>
          <input type="submit" value="Continue to checkout" className="btn btn-primary" />
        </form>
      </div>
    </div>
  );
};

interface CartItemsProps {
  items: Product[];
  deleteCartItem: (productId: number) => void;
  totalPrice: number;
}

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
