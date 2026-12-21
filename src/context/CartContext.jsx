import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");

    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, selectedColor, selectedSize, quantity) => {
    const cartItem = {
      productId: product.id,
      title: product.title,
      price: product.price,
      image: product.images[0],
      color: selectedColor,
      size: selectedSize,
      quantity: quantity,
    };

    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) =>
          item.productId === cartItem.productId &&
          item.color === cartItem.color &&
          item.size === cartItem.size,
      );

      if (existingItem) {
        return prevCart.map((item) => {
          if (
            item.productId === cartItem.productId &&
            item.color === cartItem.color &&
            item.size === cartItem.size
          ) {
            return {
              ...item,
              quantity: item.quantity + cartItem.quantity,
            };
          }

          return item;
        });
      }

      return [...prevCart, cartItem];
    });
  };

  const updateQuantity = (productId, color, size, quantity) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.productId === productId &&
        item.color === color &&
        item.size === size
          ? { ...item, quantity }
          : item,
      ),
    );
  };

  const removeFromCart = (productId, color, size) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.color === color &&
            item.size === size
          ),
      ),
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

function useCart() {
  return useContext(CartContext);
}

export { CartProvider, useCart };
