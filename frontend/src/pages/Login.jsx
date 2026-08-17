import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();

    setError("");

    // Temporary login.
    // This will later be replaced with the backend API.
    if (
      email === "diya@example.com" &&
      password === "LeaveDemo@2026"
    ) {
      localStorage.setItem("token", "temporary-token");

      navigate("/dashboard");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="login-page">

      {/* =================================
          LEFT BRANDING PANEL
      ================================== */}

      <div className="login-brand-panel">

        <div className="login-brand">

          <div className="login-brand-icon">
            L
          </div>

          <span>LeaveFlow</span>

        </div>


        <div className="login-brand-content">

          <div className="login-eyebrow">
            EMPLOYEE LEAVE MANAGEMENT
          </div>

          <h1>
            Your time off,
            <br />
            made simple.
          </h1>

          <p>
            Manage your leave requests, check your
            balance, and stay updated — all from one
            simple employee portal.
          </p>


          <div className="login-features">

            <div className="login-feature">
              <div className="feature-check">✓</div>

              <div>
                <strong>Easy leave management</strong>

                <span>
                  Request and track your leave in one place.
                </span>
              </div>
            </div>


            <div className="login-feature">
              <div className="feature-check">✓</div>

              <div>
                <strong>Real-time status</strong>

                <span>
                  Know whether your requests are pending,
                  approved, or rejected.
                </span>
              </div>
            </div>


            <div className="login-feature">
              <div className="feature-check">✓</div>

              <div>
                <strong>Leave balance at a glance</strong>

                <span>
                  Always know how many days you have left.
                </span>
              </div>
            </div>

          </div>

        </div>


        <div className="login-brand-footer">
          © 2026 LeaveFlow
        </div>

      </div>


      {/* =================================
          RIGHT LOGIN PANEL
      ================================== */}

      <div className="login-form-panel">

        <div className="login-form-container">

          <div className="login-mobile-brand">

            <div className="login-brand-icon">
              L
            </div>

            <span>LeaveFlow</span>

          </div>


          <div className="login-heading">

            <h2>
              Welcome back
            </h2>

            <p>
              Sign in to access your employee dashboard.
            </p>

          </div>


          <form onSubmit={handleLogin}>

            {/* Email */}

            <div className="login-form-group">

              <label htmlFor="email">
                Work email
              </label>

              <input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                autoComplete="email"
                required
              />

            </div>


            {/* Password */}

            <div className="login-form-group">

              <div className="password-label-row">

                <label htmlFor="password">
                  Password
                </label>

                <button
                  type="button"
                  className="forgot-password"
                  onClick={() => {
                    alert(
                      "Please contact your HR administrator to reset your password."
                    );
                  }}
                >
                  Forgot password?
                </button>

              </div>

              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                autoComplete="current-password"
                required
              />

            </div>


            {/* Error */}

            {error && (
              <div className="login-error">
                <span>!</span>

                <p>{error}</p>
              </div>
            )}


            {/* Submit */}

            <button
              type="submit"
              className="login-submit-button"
            >
              Sign in
            </button>

          </form>


          {/* Demo credentials */}

          <div className="demo-credentials">

            <div className="demo-title">
              Demo account
            </div>

            <div className="demo-details">
              <span>diya@example.com</span>

              <span>•</span>

              <span>LeaveDemo@2026</span>
            </div>

          </div>


          <p className="login-security">
            🔒 Your employee information is securely managed.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;