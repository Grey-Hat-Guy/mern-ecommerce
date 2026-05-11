import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import { toast } from "react-toastify";

function Navbar() {
  const { cartItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    dispatch(logout());
    toast.success("Logged Out!");
    navigate("/");
  };

  return (
    <div className="bg-black text-white p-4 flex justify-between items-center sticky top-0">
      <h1 className="text-2xl font-bold">E-Commerce</h1>
      <div className="flex gap-5 items-center">
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({cartItems.length})</Link>
        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-1 rounded cursor-pointer"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
