import { Link, useLocation } from "react-router-dom";

import "./OrderSuccess.css";

function OrderSuccess() {
  const location = useLocation();

  const orderId =
    location.state?.orderId ||
    "NOVA-" + Math.floor(10000 + Math.random() * 90000);

  const total = location.state?.total || 0;

  return (
    <main className="success-page">
      <div className="success-container">
        <div className="success-icon">✓</div>

        <span className="success-eyebrow">ORDER CONFIRMED</span>

        <h1>
          Thank you.
          <br />
          It's on its way.
        </h1>

        <p>
          Your NOVA order has been successfully placed. We've saved your order
          details and you'll receive updates shortly.
        </p>

        <div className="success-details">
          <div>
            <span>ORDER NUMBER</span>

            <strong>{orderId}</strong>
          </div>

          <div>
            <span>ORDER TOTAL</span>

            <strong>₹{Number(total).toLocaleString("en-IN")}</strong>
          </div>
        </div>

        <div className="success-actions">
          <Link to="/shop" className="success-primary">
            Continue Shopping
            <span>→</span>
          </Link>

          <Link to="/" className="success-secondary">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

export default OrderSuccess;
