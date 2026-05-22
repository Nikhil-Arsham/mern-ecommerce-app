import { createContext, useState } from "react";

export const CartContext = createContext();

function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {

    const exists = cartItems.find(
      (item) => item._id === product._id
    );

    if (exists) {

      setCartItems(

        cartItems.map((item) =>

          item._id === product._id

            ? {
                ...item,
                qty: item.qty + 1,
              }

            : item

        )

      );

    } else {

      setCartItems([
        ...cartItems,
        {
          ...product,
          qty: 1,
        },
      ]);

    }

  };

  const removeFromCart = (id) => {

    setCartItems(

      cartItems.filter(
        (item) => item._id !== id
      )

    );

  };

  return (

    <CartContext.Provider

      value={{
        cartItems,
        addToCart,
        removeFromCart,
      }}

    >

      {children}

    </CartContext.Provider>

  );
}

export default CartProvider;