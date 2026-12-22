import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const API_URL =
  "https://student-management-production-9d63e429.up.railway.app/api/auth/login";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      login(
        {
          id: data.id,
          name: data.name,
          email: data.email,
        },
        data.token
      );

      // Success popup
      alert("Login Successful!");

      navigate("/dashboard");

    } catch (err) {
      console.log(err);
      alert("Server Error");
    }
  };

  return (
    <div className="auth-container">

      <h1>Student Management System</h1>

      <h2>Login</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Login
        </button>

      </form>

      <p>Don't have an account?</p>

      <Link to="/signup">
        Sign Up
      </Link>

    </div>
  );
}

export default Login;
