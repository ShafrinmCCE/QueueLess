
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './db.js'
import orderRoutes from './routes/orderRoutes.js'
dotenv.config()

const app = express()

app.use(express.json())
app.use(cors())
app.use('/orders', orderRoutes)

app.get('/', (req, res) => {
    res.send('QueueLess Backend is Running!')
})

const PORT = process.env.PORT || 5000

async function startServer() {
    await connectDB()

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`)
    })
}

startServer()
