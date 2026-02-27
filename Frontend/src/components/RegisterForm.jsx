// // frontend/components/RegisterForm.jsx
// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function RegisterForm() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     try {
//       const res = await axios.post("http://localhost:5000/auth/register", form);
//       localStorage.setItem("token", res.data.token);
//       alert("Registration successful!");
//       navigate("/dashboard");
//     } catch (err) {
//       setError(err.response?.data?.error || err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ maxWidth: 400, margin: "100px auto", textAlign: "center" }}>
//       <h2>Register</h2>
//       <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
//         <input
//           type="text"
//           name="name"
//           placeholder="Full Name"
//           value={form.name}
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={form.email}
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={form.password}
//           onChange={handleChange}
//           required
//         />
//         <button type="submit" disabled={loading}>
//           {loading ? "Registering..." : "Register"}
//         </button>
//       </form>
//       {error && <div style={{ color: "red", marginTop: 10 }}>{error}</div>}
//       <p style={{ marginTop: 10 }}>
//         Already have an account? <a href="/login">Login</a>
//       </p>
//     </div>
//   );
// }

// src/components/RegisterForm.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function RegisterForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post("http://localhost:5000/auth/register", form);
      localStorage.setItem("token", res.data.token);
      alert("Registration successful!");
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #0d1117, #1a1f2b)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.05)",
          padding: "50px 40px",
          borderRadius: 16,
          width: 400,
          color: "#fff",
          boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "2.5rem", marginBottom: 20 }}>Register</h2>
        <form style={{ display: "flex", flexDirection: "column", gap: 15 }} onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
            style={{
              padding: "14px",
              fontSize: 16,
              borderRadius: 8,
              border: "none",
              outline: "none",
            }}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            style={{
              padding: "14px",
              fontSize: 16,
              borderRadius: 8,
              border: "none",
              outline: "none",
            }}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            style={{
              padding: "14px",
              fontSize: 16,
              borderRadius: 8,
              border: "none",
              outline: "none",
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: 10,
              padding: "14px",
              fontSize: 18,
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              background: "linear-gradient(90deg, #00c853, #b2ff59)",
              color: "#fff",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        {error && <p style={{ color: "red", marginTop: 15 }}>{error}</p>}

        <p style={{ marginTop: 20, fontSize: 15 }}>
          Already have an account?{" "}
          <a
            href="/login"
            style={{ color: "#00c6ff", textDecoration: "none", fontWeight: "bold" }}
          >
            Login
          </a>
        </p>
      </div>
    </div>
  );
}