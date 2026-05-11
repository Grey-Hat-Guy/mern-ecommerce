import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "../features/cart/cartSlice";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Cart() {
  const { cartItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const totalPrice = cartItems.reduce((total, item) => {
    return total + item.price;
  }, 0);

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
    toast.success("Item Removed");
  };

  return (
    <>
      <Navbar />
      <div className="p-10">
        <h1 className="text-3xl font-bold mb-5">Cart Page</h1>
        {cartItems.length === 0 ? (
          <h2>Your cart is empty</h2>
        ) : (
          <>
            <div>
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="border p-4 rounded flex justify-between items-center"
                >
                  <div>
                    <h2 className="text-xl font-bold">{item.title}</h2>
                    <p>&#8377;{item.price}</p>
                  </div>

                  <button
                    onClick={() => handleRemove(item.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <h2 className="text-2xl font-bold">
                Total: &#8377;{totalPrice.toFixed(2)}
              </h2>

              <Link to="/checkout">
                <button className="bg-green-500 text-white px-5 py-2 rounded mt-5 cursor-pointer">
                  Proceed to Checkout
                </button>
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default Cart;
