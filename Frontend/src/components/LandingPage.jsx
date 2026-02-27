// // frontend/pages/LandingPage.jsx
// import React from "react";
// import { useNavigate } from "react-router-dom";

// export default function LandingPage() {
//   const navigate = useNavigate();

//   return (
//     <div
//       style={{
//         height: "100vh",
//         width: "100vw",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         backgroundImage: "url('/assets/landing-bg.jpg')", // replace with your background
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         color: "#fff",
//         textAlign: "center",
//         fontFamily: "'Poppins', sans-serif",
//       }}
//     >
//       <div
//         style={{
//           backgroundColor: "rgba(0,0,0,0.6)",
//           padding: "40px 60px",
//           borderRadius: 12,
//           boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
//           maxWidth: 600,
//         }}
//       >
//         <h1 style={{ fontSize: "3rem", marginBottom: 20 }}>Welcome to SafeRoute</h1>
//         <p style={{ fontSize: "1.2rem", marginBottom: 30 }}>
//           Navigate your city safely with optimized routes, SOS alerts, and real-time safety data.
//         </p>
//         <div style={{ display: "flex", justifyContent: "center", gap: 20 }}>
//           <button
//             onClick={() => navigate("/login")}
//             style={{
//               padding: "12px 30px",
//               fontSize: 16,
//               borderRadius: 8,
//               border: "none",
//               cursor: "pointer",
//               background: "linear-gradient(90deg, #0072ff, #00c6ff)",
//               color: "#fff",
//               transition: "0.3s",
//             }}
//             onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
//             onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
//           >
//             Login
//           </button>
//           <button
//             onClick={() => navigate("/register")}
//             style={{
//               padding: "12px 30px",
//               fontSize: 16,
//               borderRadius: 8,
//               border: "none",
//               cursor: "pointer",
//               background: "linear-gradient(90deg, #00c853, #b2ff59)",
//               color: "#fff",
//               transition: "0.3s",
//             }}
//             onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
//             onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
//           >
//             Register
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// src/components/LandingPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        background: "linear-gradient(135deg, #0d1117, #1a1f2b)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
        fontFamily: "'Poppins', sans-serif",
        textAlign: "center",
        padding: "0 20px",
      }}
    >
      {/* Heading */}
      <h1 style={{ fontSize: "4rem", marginBottom: 25 }}>SafeRoute</h1>
      <p style={{ fontSize: "1.5rem", maxWidth: 700, marginBottom: 50 }}>
        Navigate your city safely with optimized routes, real-time safety alerts, and SOS assistance.
      </p>

      {/* Buttons */}
      <div style={{ display: "flex", gap: 25, flexWrap: "wrap", justifyContent: "center" }}>
        <button
          onClick={() => navigate("/login")}
          style={{
            padding: "14px 36px",
            fontSize: 18,
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
            background: "linear-gradient(90deg, #0072ff, #00c6ff)",
            color: "#fff",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
        >
          Login
        </button>
        <button
          onClick={() => navigate("/register")}
          style={{
            padding: "14px 36px",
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
          Register
        </button>
      </div>

      {/* Features Section */}
      <div
        style={{
          marginTop: 100,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 60,
          maxWidth: 1000,
        }}
      >
        <FeatureCard
          title="Fastest Routes"
          icon="🛣️"
          description="Get optimized paths to reach your destination quickly."
        />
        <FeatureCard
          title="Safe Navigation"
          icon="🛡️"
          description="Avoid high-risk areas with our safety scoring system."
        />
        <FeatureCard
          title="SOS Alerts"
          icon="🚨"
          description="Send emergency alerts instantly with location tracking."
        />
      </div>
    </div>
  );
}

// Feature Card Component
function FeatureCard({ title, icon, description }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.1)",
        padding: "25px",
        borderRadius: 14,
        width: 250,
        color: "#fff",
        textAlign: "center",
        boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
        transition: "0.3s",
      }}
      onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
      onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      <div style={{ fontSize: 48, marginBottom: 18 }}>{icon}</div>
      <h3 style={{ marginBottom: 12, fontSize: 22 }}>{title}</h3>
      <p style={{ fontSize: 16 }}>{description}</p>
    </div>
  );
}