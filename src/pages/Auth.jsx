import { useState } from "react";

import {
  loginUser,
  registerUser,
  loginWithGoogle,
} from "../firebase";

import { useNavigate } from "react-router-dom";

function Auth() {

  /* ROUTER */
  const navigate = useNavigate();

  /* STATES */
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [isLogin, setIsLogin] =
    useState(true);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  /* LOGIN / SIGNUP */
  async function handleAuth(e) {

    e.preventDefault();

    setError("");

    /* REMOVE SPACES */
    const cleanEmail = email.trim();

    /* VALIDATION */
    if (!cleanEmail) {
      return setError(
        "Email is required"
      );
    }

    if (!password) {
      return setError(
        "Password is required"
      );
    }

    try {

      setLoading(true);

      /* LOGIN */
      if (isLogin) {

        await loginUser(
          cleanEmail,
          password
        );

      }

      /* SIGNUP */
      else {

        await registerUser(
          cleanEmail,
          password
        );
      }

      /* SUCCESS REDIRECT */
      navigate("/");

    } catch (error) {

      console.log(error);

      setError(error.message);

    } finally {

      setLoading(false);
    }
  }

  /* GOOGLE LOGIN */
  async function handleGoogleLogin() {

    try {

      setLoading(true);

      await loginWithGoogle();

      /* REDIRECT HOME */
      navigate("/");

    } catch (error) {

      console.log(error);

      setError(error.message);

    } finally {

      setLoading(false);
    }
  }

  return (
    <div className="auth-container">

      {/* LOGO */}
      <h1 className="auth-logo">
        NETFLIX
      </h1>

      {/* AUTH BOX */}
      <form
        className="auth-box"
        onSubmit={handleAuth}
      >

        <h2 className="auth-title">

          {isLogin
            ? "Login"
            : "Create Account"}

        </h2>

        {/* ERROR */}
        {error && (
          <p className="auth-error">
            {error}
          </p>
        )}

        {/* EMAIL */}
        <input
          type="email"

          placeholder="Enter email"

          value={email}

          onChange={(e) =>
            setEmail(e.target.value)
          }

          className="auth-input"
        />

        {/* PASSWORD */}
        <input
          type="password"

          placeholder="Enter password"

          value={password}

          onChange={(e) =>
            setPassword(e.target.value)
          }

          className="auth-input"
        />

        {/* LOGIN BUTTON */}
        <button
          type="submit"
          className="auth-btn"

          disabled={loading}
        >

          {loading
            ? "Loading..."
            : isLogin
              ? "Login"
              : "Sign Up"}

        </button>

        {/* GOOGLE BUTTON */}
        <button
          type="button"

          onClick={handleGoogleLogin}

          className="google-btn"
        >
          Continue with Google
        </button>

        {/* TOGGLE LOGIN/SIGNUP */}
        <p
          className="auth-toggle"

          onClick={() =>
            setIsLogin(!isLogin)
          }
        >

          {isLogin
            ? "Create account"
            : "Already have account? Login"}

        </p>

      </form>

    </div>
  );
}

export default Auth;