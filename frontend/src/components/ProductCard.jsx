import { useContext } from "react";

import { CartContext } from "../context/CartContext";

function ProductCard({

  image,
  title,
  price,
  product,

}) {

  const { addToCart } = useContext(CartContext);

  return (

    <div className="bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">

      <img
        src={image}
        alt={title}
        className="h-72 w-full object-cover"
      />

      <div className="p-5">

        <h2 className="text-2xl font-bold mb-3">
          {title}
        </h2>

        <p className="text-blue-400 text-xl font-semibold mb-4">
          ₹{price}
        </p>

        <button

          onClick={() => addToCart(product)}

          className="w-full bg-blue-500 hover:bg-blue-600 py-3 rounded-xl transition"

        >

          Add To Cart

        </button>

      </div>

    </div>

  );
}

export default ProductCard;