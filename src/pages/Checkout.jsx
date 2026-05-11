import React from "react";
import { useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import Navbar from "../components/Navbar";

function Checkout() {
  const { cartItems } = useSelector((state) => state.cart);

  const totalPrice = cartItems.reduce((total, item) => {
    return total + item.price;
  }, 0);

  const handleOrder = () => {
    toast.success("Order placed successfully!");
  };

  return (
    <>
      <Navbar />
      <ToastContainer autoClose={1500} />
      <div className="p-10">
        <h1 className="text-3xl font-bold mb-5">Checkout Page</h1>

        <div className="border p-5 rounded">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center mb-3"
            >
              <h2>{item.title}</h2>
              <p>&#8377;{item.price}</p>
            </div>
          ))}

          <hr className="my-5" />
          <h2 className="text-2xl font-bold">
            Total: &#8377;{totalPrice.toFixed(2)}
          </h2>
          <button
            onClick={handleOrder}
            className="bg-green-500 text-white px-5 py-2 rounded mt-5 cursor-pointer"
          >
            Place Order
          </button>
        </div>
      </div>
    </>
  );
}

export default Checkout;
