import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import "./Login.css";

function Login() {
  const { isAuthenticated, loginAsGuest } = useAuth();

  const location = useLocation();

  if (isAuthenticated) {
    const destination = location.state?.from || "/checkout";

    return <Navigate to={destination} replace />;
  }

  const handleGuestLogin = () => {
    loginAsGuest();
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand">
          NOVA<span>.</span>
        </div>

        <span className="login-eyebrow">WELCOME BACK</span>

        <h1>
          Your cart
          <br />
          is waiting.
        </h1>

        <p className="login-description">
          Sign in to continue shopping and access your saved cart.
        </p>

        <button className="guest-login-button" onClick={handleGuestLogin}>
          Continue as Guest
          <span>→</span>
        </button>

        <p className="guest-note">No account required for this demo.</p>
      </section>

      <div className="login-decoration">
        <div className="login-circle"></div>

        <div className="login-label">
          SHOP
          <br />
          SIMPLE.
        </div>
      </div>
    </main>
  );
}

export default Login;
