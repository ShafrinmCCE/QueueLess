
import { useNavigate } from 'react-router-dom'
function Cart({ cart, setCart }) {
    const navigate = useNavigate()
    function increaseQuantity(id) {
        setCart(cart.map(item =>
            item.id === id
                ? { ...item, quantity: item.quantity + 1 }
                : item
        ))
    }

    function decreaseQuantity(id) {
        setCart(cart.map(item =>
            item.id === id
                ? { ...item, quantity: item.quantity - 1 }
                : item
        ).filter(item => item.quantity > 0))
    }

    function removeItem(id) {
        setCart(cart.filter(item => item.id !== id))
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    )

    return (
        <div className="cart-container">

            <h1>My Cart</h1>
            <p>Review your selected food items</p>

            {cart.length === 0 ? (
                <h2>Your cart is empty!</h2>
            ) : (
                <>
                    {cart.map(item => (
                        <div className="cart-item" key={item.id}>

                            <div>
                                <h3>{item.emoji} {item.name}</h3>
                                <p>₹{item.price} each</p>
                            </div>

                            <div className="quantity-controls">
                                <button onClick={() => decreaseQuantity(item.id)}>−</button>
                                <span>{item.quantity}</span>
                                <button onClick={() => increaseQuantity(item.id)}>+</button>
                            </div>

                            <h3>₹{item.price * item.quantity}</h3>

                            <button
                                className="remove-btn"
                                onClick={() => removeItem(item.id)}
                            >
                                Remove
                            </button>

                        </div>
                    ))}

                    <h2 className="cart-total">Total: ₹{total}</h2>

                    <button
    className="checkout-btn"
    onClick={() => navigate('/checkout')}
>
    Proceed to Checkout
</button>
                </>
            )}

        </div>
    )
}

export default Cart