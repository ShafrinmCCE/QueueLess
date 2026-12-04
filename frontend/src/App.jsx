
import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Login from './pages/Login'
import Register from './pages/Register'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'
import TrackOrder from './pages/TrackOrder'
import API from './api/axios'

function App() {

    const [cart, setCart] = useState([])
    const [order, setOrder] = useState(null)

    function addToCart(food) {
        const existingItem = cart.find(item => item.id === food.id)

        if (existingItem) {
            setCart(cart.map(item =>
                item.id === food.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ))
        } else {
            setCart([...cart, { ...food, quantity: 1 }])
        }
    }

    async function placeOrder() {

        if (cart.length === 0) {
            return false
        }

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity, 0
        )

        const orderData = {
            items: cart.map(item => ({
                name: item.name,
                price: item.price,
                quantity: item.quantity
            })),
            total: total
        }

        try {
            const response = await API.post('/orders', orderData)

            setOrder(response.data.order)
            setCart([])

            return true

        } catch (error) {
            console.error('Order placement failed:', error)

            alert('Unable to place order. Please try again.')

            return false
        }
    }

    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route
                    path="/menu"
                    element={<Menu cart={cart} addToCart={addToCart} />}
                />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route
                    path="/cart"
                    element={<Cart cart={cart} setCart={setCart} />}
                />

                <Route
                    path="/checkout"
                    element={<Checkout cart={cart} placeOrder={placeOrder} />}
                />

                <Route
                    path="/order-success"
                    element={<OrderSuccess order={order} />}
                />
                <Route path="/track-order" element={<TrackOrder />} />
            </Routes>
            
        </>
    )
}

export default App
