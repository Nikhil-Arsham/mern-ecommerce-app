import { useState } from "react";

import axios from "axios";

function Login() {

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const { data } = await axios.post(

        "http://localhost:8000/api/auth/login",

        {
          email,
          password,
        }

      );

      localStorage.setItem(
        "userInfo",
        JSON.stringify(data)
      );

      alert("Login Success");

    } catch (error) {

      alert("Invalid Credentials");

    }

  };


  return (
    <div className="min-h-screen flex items-center justify-center">

      <form
        onSubmit={handleSubmit}
        className="bg-slate-800 p-10 rounded-2xl w-[400px]"
      >

        <h1 className="text-4xl font-bold mb-8 text-center">

          Login

        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full p-4 rounded-xl mb-5 bg-slate-700 outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full p-4 rounded-xl mb-5 bg-slate-700 outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-blue-500 py-4 rounded-xl hover:bg-blue-600 transition"
        >

          Login

        </button>

      </form>

    </div>
  );
}

export default Login;