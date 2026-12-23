function Cart({
  cartItems,
  removeFromCart,
  updateQuantity,
  totalPrice,
  totalQuantity
}) {
  return (
    <div>
      <h1>Your Shopping Cart</h1>

      <p>Total Items: {totalQuantity}</p>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map(item => (
          <div key={item.id}>
            <h3>{item.name}</h3>
            <p>Price: KSh {item.price}</p>
            <p>Quantity: {item.quantity}</p>

            <button onClick={() => updateQuantity(item.id, -1)}>
              -
            </button>

            <button onClick={() => updateQuantity(item.id, 1)}>
              +
            </button>

            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>

            <p>Subtotal: KSh {item.price * item.quantity}</p>
          </div>
        ))
      )}

      <h2>Total: KSh {totalPrice}</h2>
    </div>
  );
}

export default Cart;