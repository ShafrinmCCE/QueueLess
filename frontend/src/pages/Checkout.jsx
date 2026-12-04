
import { useNavigate } from 'react-router-dom'

function Checkout({ cart, placeOrder }) {

    const navigate = useNavigate()

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    )

    async function handlePlaceOrder() {

        if (cart.length === 0) {
            return
        }

        const success = await placeOrder()

        if (success) {
            navigate('/order-success')
        }
    }

    return (
        <div className="checkout-container">
            <h1>Checkout</h1>
            <p>Review your order before placing it.</p>

            <div className="checkout-card">
                <h2>Order Summary</h2>

                {cart.length === 0 ? (
                    <p>Your cart is empty!</p>
                ) : (
                    <>
                        {cart.map(item => (
                            <div className="checkout-item" key={item.id}>
                                <span>
                                    {item.emoji} {item.name} × {item.quantity}
                                </span>

                                <span>
                                    ₹{item.price * item.quantity}
                                </span>
                            </div>
                        ))}

                        <div className="checkout-total">
                            <h3>Total Amount</h3>
                            <h3>₹{total}</h3>
                        </div>

                        <button
                            className="place-order-btn"
                            onClick={handlePlaceOrder}
                        >
                            Place Order
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}

export default Checkout
