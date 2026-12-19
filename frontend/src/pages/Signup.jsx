import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_URL =
  "https://student-management-production-9d63e429.up.railway.app/api/auth/signup";

function Signup() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });


  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await fetch(API_URL, {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(form)

      });


      const data = await res.json();


      if(!res.ok){
        alert(data.message);
        return;
      }


      alert("Account created successfully");

      navigate("/login");


    } catch(error){

      console.log(error);
      alert("Server error");

    }

  };


  return (

    <div>

      <h1>
        Create Account
      </h1>


      <form onSubmit={handleSubmit}>


        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
          required
        />


        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />


        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />


        <button type="submit">
          Signup
        </button>


      </form>


      <p>
        Already have an account?
      </p>


      <Link to="/login">
        Login
      </Link>


    </div>

  );

}

export default Signup;