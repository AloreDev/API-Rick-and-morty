
import express from 'express'
import dotenv from 'dotenv'
import morgan from 'morgan'
import router from '../../routes/users.routes'

dotenv.config()
const app = express()

// ------------------------- Middlewares
app.use(express.json())
app.use(morgan('dev'))

// ------------------------- Routes
app.use('/api', router)


export default app
