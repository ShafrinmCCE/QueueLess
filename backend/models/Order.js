
import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema({

    token: {
        type: Number,
        required: true
    },

    items: [
        {
            name: {
                type: String,
                required: true
            },

            price: {
                type: Number,
                required: true
            },

            quantity: {
                type: Number,
                required: true
            }
        }
    ],

    total: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        default: 'Pending'
    }

}, { timestamps: true })

const Order = mongoose.model('Order', orderSchema)

export default Order
