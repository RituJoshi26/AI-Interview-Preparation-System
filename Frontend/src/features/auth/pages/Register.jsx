import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../hooks/useAuth";

const Register = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { loading, handleRegister } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!username || !email || !password) {
      setError("Please fill all fields");
      return;
    }

    try {
      setIsSubmitting(true);

      await handleRegister({
        username,
        email,
        password,
      });

      navigate("/");
    } catch (err) {
      console.log(err);

      setError(err?.response?.data?.message || "Registration failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background:
            "linear-gradient(to bottom right, #0f172a, #111827, #1e293b)",
          color: "white",
        }}
      >
        <h1>Loading.......</h1>
      </main>
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to bottom right, #0f172a, #111827, #1e293b)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Glow */}
      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "rgba(255,45,120,0.14)",
          filter: "blur(120px)",
          top: "-120px",
          left: "-100px",
        }}
      />

      <div
        style={{
          position: "absolute",
          width: "450px",
          height: "450px",
          borderRadius: "50%",
          background: "rgba(255,45,120,0.10)",
          filter: "blur(120px)",
          bottom: "-100px",
          right: "-80px",
        }}
      />

      {/* Register Card */}
      <div
        style={{
          width: "100%",
          maxWidth: "480px",
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(18px)",
          borderRadius: "28px",
          padding: "42px",
          position: "relative",
          zIndex: 10,
          boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
        }}
      >
        {/* Icon */}
        <div
          style={{
            width: "78px",
            height: "78px",
            borderRadius: "24px",
            margin: "0 auto 26px auto",
            background: "#ff2d78",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 18px 40px rgba(255,45,120,0.35)",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14"></path>
            <path d="M5 12h14"></path>
          </svg>
        </div>

        {/* Heading */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "34px",
          }}
        >
          <h1
            style={{
              fontSize: "2.5rem",
              fontWeight: "500",
              color: "white",
              marginBottom: "12px",
              letterSpacing: "-1px",
            }}
          >
            Create Your Account
          </h1>

          <p
            style={{
              color: "#94a3b8",
              lineHeight: "1.8",
              fontSize: "0.98rem",
              maxWidth: "340px",
              margin: "0 auto",
            }}
          >
            Start building personalized AI-powered interview strategies and
            track your career preparation journey.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* ERROR */}
          {error && (
            <div
              style={{
                background: "rgba(239,68,68,0.12)",
                border: "1px solid rgba(239,68,68,0.22)",
                color: "#f87171",
                padding: "14px",
                borderRadius: "14px",
                marginBottom: "24px",
                fontSize: "0.95rem",
                fontWeight: "500",
              }}
            >
              {error}
            </div>
          )}

          {/* USERNAME */}
          <div
            style={{
              marginBottom: "22px",
            }}
          >
            <label
              htmlFor="username"
              style={{
                display: "block",
                marginBottom: "10px",
                color: "#e2e8f0",
                fontWeight: "600",
                fontSize: "0.95rem",
              }}
            >
              Username
            </label>

            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              type="text"
              id="username"
              name="username"
              placeholder="Enter your username"
              style={{
                width: "100%",
                padding: "16px",
                borderRadius: "16px",
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.05)",
                color: "white",
                fontSize: "1rem",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          {/* EMAIL */}
          <div
            style={{
              marginBottom: "22px",
            }}
          >
            <label
              htmlFor="email"
              style={{
                display: "block",
                marginBottom: "10px",
                color: "#e2e8f0",
                fontWeight: "600",
                fontSize: "0.95rem",
              }}
            >
              Email Address
            </label>

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              style={{
                width: "100%",
                padding: "16px",
                borderRadius: "16px",
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.05)",
                color: "white",
                fontSize: "1rem",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          {/* PASSWORD */}
          <div
            style={{
              marginBottom: "28px",
            }}
          >
            <label
              htmlFor="password"
              style={{
                display: "block",
                marginBottom: "10px",
                color: "#e2e8f0",
                fontWeight: "600",
                fontSize: "0.95rem",
              }}
            >
              Password
            </label>

            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              id="password"
              name="password"
              placeholder="Create a password"
              style={{
                width: "100%",
                padding: "16px",
                borderRadius: "16px",
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.05)",
                color: "white",
                fontSize: "1rem",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              width: "100%",
              padding: "16px",
              borderRadius: "18px",
              border: "none",
              background: "#ff2d78",
              color: "white",
              fontWeight: "700",
              fontSize: "1rem",
              cursor: isSubmitting ? "not-allowed" : "pointer",
              opacity: isSubmitting ? 0.7 : 1,
              transition: "0.2s ease",
              boxShadow: "0 15px 40px rgba(255,45,120,0.35)",
            }}
          >
            {isSubmitting ? "Creating Account..." : "Register"}
          </button>
        </form>

        {/* FOOTER */}
        <p
          style={{
            marginTop: "28px",
            textAlign: "center",
            color: "#94a3b8",
            fontSize: "0.95rem",
          }}
        >
          Already have an account?{" "}
          <Link
            to={"/login"}
            style={{
              color: "#ff2d78",
              textDecoration: "none",
              fontWeight: "700",
            }}
          >
            Login
          </Link>
        </p>
      </div>
    </main>
  );
};

export default Register;
