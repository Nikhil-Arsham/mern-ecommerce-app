import { useContext } from "react";

import { CartContext } from "../context/CartContext";

function Cart() {

  const {

    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,

  } = useContext(CartContext);


  const totalPrice = cartItems.reduce(

    (acc, item) => acc + item.price * item.qty,

    0

  );


  return (
    <div className="min-h-screen text-white px-10 py-10">

      <h1 className="text-5xl font-bold mb-10">
        Shopping Cart
      </h1>

      {cartItems.length === 0 ? (

        <h2>No Items In Cart</h2>

      ) : (

        <div className="space-y-6">

          {cartItems.map((item) => (

            <div
              key={item._id}
              className="bg-slate-800 p-5 rounded-2xl flex justify-between items-center"
            >

              <div className="flex items-center gap-5">

                <img
                  src={item.image || item.images?.[0]?.url}
                  alt=""
                  className="w-28 h-28 object-cover rounded-xl"
                />

                <div>

                  <h2 className="text-2xl font-bold">
                    {item.title || item.name}
                  </h2>

                  <p className="text-blue-400">
                    ₹{item.price}
                  </p>

                  <div className="flex items-center gap-4 mt-3">

                    <button
                      onClick={() => decreaseQty(item._id)}
                      className="bg-gray-700 px-4 py-2 rounded-lg"
                    >

                      -

                    </button>

                    <span className="text-xl">
                      {item.qty}
                    </span>

                    <button
                      onClick={() => increaseQty(item._id)}
                      className="bg-gray-700 px-4 py-2 rounded-lg"
                    >

                      +

                    </button>

                  </div>

                </div>

              </div>

              <button
                onClick={() => removeFromCart(item._id)}
                className="bg-red-500 px-5 py-3 rounded-xl"
              >

                Remove

              </button>

            </div>

          ))}

          <div className="text-3xl font-bold pt-10">

            Total: ₹{totalPrice}

          </div>

        </div>

      )}

    </div>
  );
}

export default Cart;