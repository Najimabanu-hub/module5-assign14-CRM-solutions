import express from 'express'
import mongoose from 'mongoose'
import morgan from 'morgan'
import 'dotenv/config'

import authRoutes from './app/routes/auth.js'
import customerRoutes from './app/routes/customers.js'
import caseRoutes from './app/routes/cases.js'
import { notFound, errorHandler } from './app/middleware/error.js'

const app = express()
app.use(express.json())
app.use(morgan('dev'))

app.get('/', (req, res) => res.send('CRM API is Running'))

app.use('/api/auth', authRoutes)
app.use('/api/customers', customerRoutes)
app.use('/api/cases', caseRoutes)

app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 4000
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`CRM backend running on port ${PORT}`))
  })
  .catch(err => {
    console.error('DB connection failed', err)
    process.exit(1)
  })
