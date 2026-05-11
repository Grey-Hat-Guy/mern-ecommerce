import React, { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setCredentials } from "../features/auth/authSlice";
import { ToastContainer, toast } from "react-toastify";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await axios.post("https://dummyjson.com/auth/login", {
        username,
        password,
      });

      dispatch(
        setCredentials({
          user: response.data,
          token: response.data.accessToken,
        }),
      );

      localStorage.setItem(
        "userInfo",
        JSON.stringify({
          user: response.data,
          token: response.data.accessToken,
        }),
      );

      navigate("/products");
    } catch (error) {
      console.log(error);
      toast.error("Invalid Credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <ToastContainer autoClose={2000} />
      <div className="bg-white p-8 rounded shadow">
        <h1 className="text-2xl font-bold mb-5 text-center">Login</h1>
        <input
          type="text"
          placeholder="Username"
          className="border w-full p-2 mb-4 rounded outline-none focus:border-2"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="border w-full p-2 mb-4 rounded outline-none focus:border-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          onClick={handleLogin}
          className="bg-blue-500 text-white w-full py-2 rounded cursor-pointer hover:bg-blue-700"
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;
