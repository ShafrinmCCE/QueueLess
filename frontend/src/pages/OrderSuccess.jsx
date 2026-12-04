
function OrderSuccess({ order }) {

    if (!order) {
        return (
            <div className="success-container">
                <h2>No recent order found!</h2>
            </div>
        )
    }

    return (
        <div className="success-container">

            <div className="success-card">

                <div className="success-icon">✓</div>

                <h1>Order Placed Successfully!</h1>

                <p>Your food is being prepared.</p>

                <div className="token-box">
                    <p>Your Queue Token</p>
                    <h1>{order.token}</h1>
                </div>

                <h3>Order Summary</h3>

                {order.items.map(item => (
                    <div className="success-item" key={item.id}>
                        <span>{item.emoji} {item.name} × {item.quantity}</span>
                        <span>₹{item.price * item.quantity}</span>
                    </div>
                ))}

                <h2>Total: ₹{order.total}</h2>

                <p className="success-message">
                    Please wait for your token to be called.
                </p>

            </div>

        </div>
    )
}

export default OrderSuccess
