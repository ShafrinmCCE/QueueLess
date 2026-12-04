
import express from 'express'
import Order from '../models/Order.js'

const router = express.Router()

// Create a new order
router.post('/', async (req, res) => {
    try {
        const { items, total } = req.body

        if (!items || items.length === 0 || total === undefined) {
            return res.status(400).json({
                message: 'Please provide order items and total'
            })
        }

        const lastOrder = await Order.findOne().sort({ token: -1 })

        const nextToken = lastOrder ? lastOrder.token + 1 : 101

        const newOrder = new Order({
            token: nextToken,
            items,
            total
        })

        await newOrder.save()

        res.status(201).json({
            message: 'Order placed successfully',
            order: newOrder
        })

    } catch (error) {
        res.status(500).json({
            message: 'Failed to place order',
            error: error.message
        })
    }
})

// Get all orders
router.get('/', async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 })

        res.status(200).json(orders)

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch orders',
            error: error.message
        })
    }
})
// Get order by token
router.get('/:token', async (req, res) => {
    try {
        const token = Number(req.params.token)

        const order = await Order.findOne({ token })

        if (!order) {
            return res.status(404).json({
                message: 'Order not found'
            })
        }

        res.status(200).json(order)

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch order',
            error: error.message
        })
    }
})

export default router
