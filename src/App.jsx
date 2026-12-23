import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Header from "./components/Header";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";

function App() {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("products");

    return savedProducts
      ? JSON.parse(savedProducts)
      : [
        { id: 1, name: "Premium Headphones", price: 4500 },
        { id: 2, name: "Smart Watch", price: 3000 },
        { id: 3, name: "Wireless Mouse", price: 1500 }
      ];
  });

  function addToCart(product) {
    setCartItems(previousItems => {
      const existingProduct = previousItems.find(
        item => item.id === product.id
      );

      if (existingProduct) {
        return previousItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousItems, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(productId) {
    setCartItems(previousItems =>
      previousItems.filter(item => item.id !== productId)
    );
  }

  function updateQuantity(productId, change) {
    setCartItems(previousItems =>
      previousItems.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity + change }
          : item
      ).filter(item => item.quantity > 0)
    );
  }

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const totalQuantity = cartItems.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);
   
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);


  return (
    <div>
      <Header />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/products"
          element={
            <Products
              products={products}
              setProducts={setProducts}
              addToCart={addToCart}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
              totalPrice={totalPrice}
              totalQuantity={totalQuantity}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;