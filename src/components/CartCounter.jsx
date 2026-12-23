function CartCounter({ cartItems, removeFromCart, totalPrice, updateQuantity, totalQuantity }) {
    return (
        <div>
            <h3>Cart Items: {cartItems.length}</h3>
            <h3>Total Quantity: {totalQuantity}</h3>



            {cartItems.map(function (item) {
                return (
                    <div key={item.id}>
                        <h4>{item.name}</h4>
                        <p>KSh {item.price.toLocaleString()}</p>

                        <p>subtotal: ksh {(item.price * item.quantity).toLocaleString()}</p>

                        <p>Quantity: {item.quantity}</p>

                        <button onClick={() => updateQuantity(item.id, -1)}> - </button>
                        <button onClick={() => updateQuantity(item.id, 1)}> + </button>

                        <button onClick={() => removeFromCart(item.id)}>
                            Remove
                        </button>
                    </div>
                );
            })}
            <h3>Total: KSh {totalPrice.toLocaleString()}</h3>
        </div>
    );
}
export default CartCounter;