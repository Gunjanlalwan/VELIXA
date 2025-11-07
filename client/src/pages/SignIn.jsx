// import React, { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-toastify"; 
// import { useCart } from "../context/CartContext";
// import { BASE_URL } from "../config";

// const SignIn = () => {
//   const { fetchCart, syncGuestCart } = useCart();
//   const navigate = useNavigate();

//   const [form, setForm] = useState({ email: "", password: "" });
//   const [errors, setErrors] = useState({});


//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token) navigate("/", { replace: true });
//   }, [navigate]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" });
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!form.email.includes("@")) newErrors.email = "Enter a valid email.";
//     if (!form.password) newErrors.password = "Password is required.";
//     return newErrors;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const validationErrors = validate();
//     setErrors(validationErrors);

//     if (Object.keys(validationErrors).length > 0) return;

//     try {
//       const res = await axios.post(`${BASE_URL}/login`, {
//         emailLogin: form.email,
//         passwordLogin: form.password,
//       });

//       const token = res.data.token;
//       const user = res.data.user;

//       if (token) {
//         localStorage.setItem("token", token);
//         localStorage.setItem("user", JSON.stringify(user || form.email));


//         await syncGuestCart();
//         await fetchCart();

//         toast.success(res.data.message || "Login successful!", {
//           position: "bottom-right",
//           autoClose: 1500,
//           onClose: () => navigate("/"),
//         });
//       } else {
//         toast.error(res.data.message || "Invalid login credentials.", {
//           position: "bottom-right",
//           autoClose: 1500,
//         });
//       }
//     } catch (err) {
//       const msg =
//         err.response?.data?.message || "Login failed. Please try again.";
//       toast.error(msg, {
//         position: "bottom-right",
//         autoClose: 1500,
//       });
//     }
//   };

//   return (
//     <>
//       <section style={{ padding: "60px 20px", background: "#f9f9f9" }}>
//         <div
//           style={{
//             maxWidth: "500px",
//             margin: "0 auto",
//             background: "#fff",
//             padding: "30px",
//             borderRadius: "10px",
//             boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
//           }}
//         >
//           <h2
//             style={{
//               textAlign: "center",
//               marginBottom: "30px",
//               fontWeight: "bold",
//             }}
//           >
//             Sign In
//           </h2>

//           <form onSubmit={handleSubmit}>
//             <div style={{ marginBottom: "20px" }}>
//               <label>Email Address</label>
//               <input
//                 type="email"
//                 name="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 className="form-control"
//                 style={{ width: "100%", padding: "10px", marginTop: "5px" }}
//               />
//               {errors.email && (
//                 <small style={{ color: "red" }}>{errors.email}</small>
//               )}
//             </div>

//             <div style={{ marginBottom: "5px" }}>
//               <label>Password</label>
//               <input
//                 type="password"
//                 name="password"
//                 value={form.password}
//                 onChange={handleChange}
//                 className="form-control"
//                 style={{ width: "100%", padding: "10px", marginTop: "5px" }}
//               />
//               {errors.password && (
//                 <small style={{ color: "red" }}>{errors.password}</small>
//               )}
//             </div>

//             <div style={{ textAlign: "right", marginBottom: "20px" }}>
//               <Link
//                 to="/forgot-password"
//                 style={{ fontSize: "14px", color: "#555" }}
//               >
//                 Forgot Password?
//               </Link>
//             </div>

//             <button
//               type="submit"
//               style={{
//                 width: "100%",
//                 padding: "12px",
//                 background: "#222",
//                 color: "#fff",
//                 border: "none",
//                 borderRadius: "5px",
//               }}
//             >
//               Sign In
//             </button>

//             <div style={{ textAlign: "center", marginTop: "20px" }}>
//               <span style={{ color: "#000" }}>Don't have an account? </span>
//               <Link to="/register" className="text-dark fw-bold">
//                 Register
//               </Link>
//             </div>
//           </form>
//         </div>
//       </section>
//     </>
//   );
// };

// export default SignIn;





import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext"; // ✅ Import user context
import { BASE_URL } from "../config";

const SignIn = () => {
  const { fetchCart, syncGuestCart } = useCart();
  const { getUserInfo } = useUser(); // ✅ Access getUserInfo
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) navigate("/", { replace: true });
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.email.includes("@")) newErrors.email = "Enter a valid email.";
    if (!form.password) newErrors.password = "Password is required.";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    try {
      const res = await axios.post(`${BASE_URL}/login`, {
        emailLogin: form.email,
        passwordLogin: form.password,
      });

      const token = res.data.token;
      const user = res.data.user;

      if (token) {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user || form.email));

        await getUserInfo(); // ✅ Refresh the context with the latest user
        await syncGuestCart();
        await fetchCart();

        toast.success(res.data.message || "Login successful!", {
          position: "bottom-right",
          autoClose: 1500,
          onClose: () => navigate("/"),
        });
      } else {
        toast.error(res.data.message || "Invalid login credentials.", {
          position: "bottom-right",
          autoClose: 1500,
        });
      }
    } catch (err) {
      const msg =
        err.response?.data?.message || "Login failed. Please try again.";
      toast.error(msg, {
        position: "bottom-right",
        autoClose: 1500,
      });
    }
  };

  return (
    <section style={{ padding: "60px 20px", background: "#f9f9f9" }}>
      <div
        style={{
          maxWidth: "500px",
          margin: "0 auto",
          background: "#fff",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "30px", fontWeight: "bold" }}>
          Sign In
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "20px" }}>
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="form-control"
              style={{ width: "100%", padding: "10px", marginTop: "5px" }}
            />
            {errors.email && <small style={{ color: "red" }}>{errors.email}</small>}
          </div>

          <div style={{ marginBottom: "5px" }}>
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="form-control"
              style={{ width: "100%", padding: "10px", marginTop: "5px" }}
            />
            {errors.password && (
              <small style={{ color: "red" }}>{errors.password}</small>
            )}
          </div>

          <div style={{ textAlign: "right", marginBottom: "20px" }}>
            <Link to="/forgot-password" style={{ fontSize: "14px", color: "#555" }}>
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              background: "#222",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Sign In
          </button>

          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <span style={{ color: "#000" }}>Don't have an account? </span>
            <Link to="/register" className="text-dark fw-bold">
              Register
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
};

export default SignIn;
