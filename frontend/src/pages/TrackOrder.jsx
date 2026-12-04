
import { useState } from 'react'
import API from '../api/axios'

function TrackOrder() {

    const [token, setToken] = useState('')
    const [order, setOrder] = useState(null)
    const [error, setError] = useState('')

    async function trackOrder() {

        if (!token) {
            setError('Please enter your token number')
            return
        }

        try {
            setError('')
            setOrder(null)

            const response = await API.get(`/orders/${token}`)

            setOrder(response.data)

        } catch (error) {
            setError('Order not found. Please check your token.')
        }
    }

    return (
        <div className="track-container">

            <h1>Track Your Order</h1>
            <p>Enter your token number to check your order status.</p>

            <div className="track-search">

                <input
                    type="number"
                    placeholder="Enter token number"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                />

                <button onClick={trackOrder}>
                    Track Order
                </button>

            </div>

            {error && <p className="error-message">{error}</p>}

            {order && (
                <div className="track-card">

                    <h2>Order #{order.token}</h2>

                    <h3>Status: {order.status}</h3>

                    <h3>Items</h3>

                    {order.items.map((item, index) => (
                        <p key={index}>
                            {item.name} × {item.quantity}
                        </p>
                    ))}

                    <h3>Total: ₹{order.total}</h3>

                </div>
            )}

        </div>
    )
}

export default TrackOrder
