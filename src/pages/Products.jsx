import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import { addToCart } from "../features/cart/cartSlice";
import Navbar from "../components/Navbar";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispath = useDispatch();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://dummyjson.com/products");
        setProducts(res.data.products);
      } catch (error) {
        console.log(error);
        toast.error("Failed to Fetch Products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return <h1 className="text-2xl p-10">Loading...</h1>;
  }

  return (
    <>
      <Navbar />
      <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-5">
        {products.map((product) => (
          <div key={product.id} className="border rounded p-4 shadow">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-60 object-cover"
            />
            <h2 className="text-xl font-bold mt-3">{product.title}</h2>
            <p className="text-lg mt-2">&#8377;{product.price}</p>
            <button
              onClick={() => dispath(addToCart(product))}
              className="bg-blue-500 text-white px-4 py-2 rounded mt-3 cursor-pointer"
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Products;
