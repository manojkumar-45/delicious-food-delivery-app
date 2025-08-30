import React, { useContext } from "react";
import "./PlaceOrder.css";
import { StoreContext } from "../../Context/StoreContext";

const PlaceOrder = () => {
  const { cartItems, food_list } = useContext(StoreContext);

 
  const subtotal = food_list.reduce((acc, item) => {
    if (cartItems[item._id] > 0) {
      return acc + item.price * cartItems[item._id];
    }
    return acc;
  }, 0);

  const deliveryFee = subtotal > 0 ? 30 : 0; 
  const total = subtotal + deliveryFee;

  return (
    <div className="place-order">
      <div className="place-order-left">
        <h2>Delivery Information</h2>
        <form className="delivery-form">
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="text" placeholder="Phone Number" required />
          <input type="text" placeholder="Street Address" required />
          <div className="form-row">
            <input type="text" placeholder="City" required />
            <input type="text" placeholder="State" required />
          </div>
          <div className="form-row">
            <input type="text" placeholder="Pincode" required />
          </div>
        </form>
      </div>

 
      <div className="place-order-right">
        <h2>Order Summary</h2>
        <div className="summary-items">
          {food_list.map((item) => {
            if (cartItems[item._id] > 0) {
              return (
                <div className="summary-row" key={item._id}>
                  <p>
                    {item.name} x {cartItems[item._id]}
                  </p>
                  <p>₹{item.price * cartItems[item._id]}</p>
                </div>
              );
            }
            return null;
          })}
        </div>

        <hr />

        <div className="summary-row">
          <p>Subtotal</p>
          <p>₹{subtotal}</p>
        </div>
        <div className="summary-row">
          <p>Delivery Fee</p>
          <p>₹{deliveryFee}</p>
        </div>
        <div className="summary-row total">
          <b>Total</b>
          <b>₹{total}</b>
        </div>

        <button className="payment-btn">Proceed To Payment</button>
      </div>
    </div>
  );
};

export default PlaceOrder;
