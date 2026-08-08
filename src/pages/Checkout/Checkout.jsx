import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useCart } from "../../context/CartContext";
import { convertToINR } from "../../services/currencyService";

import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();

  const { cart, cartCount, cartTotal, clearCart } = useCart();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("card");

  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setIsPlacingOrder(true);

    const orderId = `NOVA-${Math.floor(10000 + Math.random() * 90000)}`;

    const order = {
      orderId,
      items: cart,
      total: cartTotal,
      customer: formData,
      paymentMethod,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem("nova_last_order", JSON.stringify(order));

    setTimeout(() => {
      clearCart();

      navigate("/order-success", {
        state: {
          orderId,
          total: cartTotal,
        },
      });
    }, 1000);
  };

  if (cart.length === 0) {
    return (
      <main className="checkout-page">
        <div className="checkout-empty">
          <span className="checkout-eyebrow">CHECKOUT</span>

          <h1>
            Your bag
            <br />
            is empty.
          </h1>

          <p>
            Add something from the NOVA collection before continuing to
            checkout.
          </p>

          <Link to="/shop" className="checkout-back-button">
            Browse Collection →
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        {/* HEADER */}

        <section className="checkout-header">
          <div>
            <span className="checkout-eyebrow">SECURE CHECKOUT</span>

            <h1>
              Almost
              <br />
              yours.
            </h1>
          </div>

          <Link to="/cart" className="back-cart-link">
            ← Back to cart
          </Link>
        </section>

        {/* CHECKOUT */}

        <form className="checkout-layout" onSubmit={handleSubmit}>
          {/* LEFT SIDE */}

          <div className="checkout-form">
            {/* CONTACT */}

            <section className="checkout-section">
              <div className="section-heading">
                <span>01</span>

                <div>
                  <h2>Contact information</h2>

                  <p>Where should we send your order updates?</p>
                </div>
              </div>

              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="firstName">First name</label>

                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Yuvraj"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="lastName">Last name</label>

                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Yadav"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="email">Email address</label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="phone">Phone number</label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>
              </div>
            </section>

            {/* SHIPPING */}

            <section className="checkout-section">
              <div className="section-heading">
                <span>02</span>

                <div>
                  <h2>Shipping address</h2>

                  <p>Where should we deliver your order?</p>
                </div>
              </div>

              <div className="form-grid">
                <div className="form-field full">
                  <label htmlFor="address">Street address</label>

                  <input
                    id="address"
                    name="address"
                    type="text"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House number and street name"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="city">City</label>

                  <input
                    id="city"
                    name="city"
                    type="text"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Kanpur"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="state">State</label>

                  <input
                    id="state"
                    name="state"
                    type="text"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="Uttar Pradesh"
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="pincode">PIN code</label>

                  <input
                    id="pincode"
                    name="pincode"
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    maxLength="6"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="208001"
                    required
                  />
                </div>
              </div>
            </section>

            {/* PAYMENT */}

            <section className="checkout-section">
              <div className="section-heading">
                <span>03</span>

                <div>
                  <h2>Payment method</h2>

                  <p>Choose how you'd like to pay.</p>
                </div>
              </div>

              <div className="payment-options">
                <label
                  className={
                    paymentMethod === "card"
                      ? "payment-option selected"
                      : "payment-option"
                  }
                >
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={(event) => setPaymentMethod(event.target.value)}
                  />

                  <span className="payment-radio" />

                  <div>
                    <strong>Credit / Debit Card</strong>

                    <small>Visa, Mastercard, RuPay</small>
                  </div>

                  <span className="payment-symbol">CARD</span>
                </label>

                <label
                  className={
                    paymentMethod === "upi"
                      ? "payment-option selected"
                      : "payment-option"
                  }
                >
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === "upi"}
                    onChange={(event) => setPaymentMethod(event.target.value)}
                  />

                  <span className="payment-radio" />

                  <div>
                    <strong>UPI</strong>

                    <small>Google Pay, PhonePe, Paytm</small>
                  </div>

                  <span className="payment-symbol">UPI</span>
                </label>

                <label
                  className={
                    paymentMethod === "cod"
                      ? "payment-option selected"
                      : "payment-option"
                  }
                >
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={(event) => setPaymentMethod(event.target.value)}
                  />

                  <span className="payment-radio" />

                  <div>
                    <strong>Cash on Delivery</strong>

                    <small>Pay when your order arrives</small>
                  </div>

                  <span className="payment-symbol">COD</span>
                </label>
              </div>
            </section>
          </div>

          {/* RIGHT SIDE */}

          <aside className="checkout-summary">
            <span className="summary-label">ORDER SUMMARY</span>

            <h2>Your order</h2>

            <div className="checkout-products">
              {cart.map((item) => {
                const price = Math.round(convertToINR(item.price));

                return (
                  <div className="checkout-product" key={item.id}>
                    <div className="checkout-product-image">
                      <img src={item.thumbnail} alt={item.title} />

                      <span>{item.quantity}</span>
                    </div>

                    <div className="checkout-product-info">
                      <strong>{item.title}</strong>

                      <small>₹{price.toLocaleString("en-IN")}</small>
                    </div>

                    <strong className="checkout-product-total">
                      ₹{(price * item.quantity).toLocaleString("en-IN")}
                    </strong>
                  </div>
                );
              })}
            </div>

            <div className="checkout-summary-lines">
              <div>
                <span>Subtotal</span>

                <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
              </div>

              <div>
                <span>Delivery</span>

                <strong className="free">FREE</strong>
              </div>
            </div>

            <div className="checkout-total">
              <span>Total</span>

              <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
            </div>

            <button
              type="submit"
              className="place-order-button"
              disabled={isPlacingOrder}
            >
              {isPlacingOrder ? "Processing..." : "Place Order"}

              <span>→</span>
            </button>

            <div className="checkout-security">
              <span>🔒</span>

              <p>Secure checkout · Free delivery · Easy returns</p>
            </div>
          </aside>
        </form>
      </div>
    </main>
  );
}

export default Checkout;
