import { Link, useNavigate } from "react-router-dom";

import { useCart } from "../../context/CartContext";
import { convertToINR } from "../../services/currencyService";

import "./Cart.css";

function Cart() {
  const navigate = useNavigate();

  const {
    cart,
    cartCount,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  if (cart.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-container cart-empty">
          <span className="cart-eyebrow">YOUR BAG</span>

          <h1>
            Nothing here
            <br />
            yet.
          </h1>

          <p>Your shopping bag is waiting for something worth having.</p>

          <Link to="/shop" className="continue-shopping">
            Continue Shopping →
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-container">
        {/* HEADER */}

        <section className="cart-header">
          <div>
            <span className="cart-eyebrow">YOUR BAG</span>

            <h1>
              Shopping
              <br />
              cart.
            </h1>
          </div>

          <span className="cart-item-count">
            {cartCount} {cartCount === 1 ? "item" : "items"}
          </span>
        </section>

        {/* CONTENT */}

        <section className="cart-layout">
          {/* PRODUCTS */}

          <div className="cart-products">
            {cart.map((item) => {
              const price = Math.round(convertToINR(item.price));

              return (
                <article className="cart-item" key={item.id}>
                  <div className="cart-item-image">
                    <img src={item.thumbnail} alt={item.title} />
                  </div>

                  <div className="cart-item-details">
                    <span className="cart-item-category">
                      {item.category?.replaceAll("-", " ")}
                    </span>

                    <h2>{item.title}</h2>

                    <span className="cart-item-price">
                      ₹{price.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="cart-item-actions">
                    <div className="quantity-control">
                      <button
                        type="button"
                        onClick={() => decreaseQuantity(item.id)}
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        onClick={() => increaseQuantity(item.id)}
                      >
                        +
                      </button>
                    </div>

                    <strong>
                      ₹{(price * item.quantity).toLocaleString("en-IN")}
                    </strong>

                    <button
                      type="button"
                      className="remove-item"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </article>
              );
            })}

            <button type="button" className="clear-cart" onClick={clearCart}>
              Clear cart
            </button>
          </div>

          {/* SUMMARY */}

          <aside className="cart-summary">
            <span className="summary-eyebrow">ORDER SUMMARY</span>

            <h2>Your order</h2>

            <div className="summary-row">
              <span>Subtotal</span>

              <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
            </div>

            <div className="summary-row">
              <span>Delivery</span>

              <strong>FREE</strong>
            </div>

            <div className="summary-divider" />

            <div className="summary-total">
              <span>Total</span>

              <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
            </div>

            <button
              type="button"
              className="checkout-button"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
              <span>→</span>
            </button>

            <Link to="/shop" className="back-to-shop">
              ← Continue Shopping
            </Link>
          </aside>
        </section>
      </div>
    </main>
  );
}

export default Cart;
