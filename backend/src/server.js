import express from 'express'
import { config } from 'dotenv'
import cors from 'cors'

import expenseRoute from '../src/routes/expenseRoutes.js'
import { connectDB, disconnectDB, prisma } from './config/db.js'

config()
connectDB()

const app = express()
const PORT = process.env.PORT || 5001

app.use(cors())
app.use(express.json())
app.use('/api/expense', expenseRoute)

app.listen(PORT, () => {
  console.log(`Server started on PORT ${PORT}`)
})
