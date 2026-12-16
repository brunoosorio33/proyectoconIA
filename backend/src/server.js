require('dotenv').config()

const cors = require('cors')
const express = require('express')
const { connectDatabase, disconnectDatabase } = require('./config/database')
const healthRouter = require('./routes/health')
const productRouter = require('./routes/products')
const errorHandler = require('./middleware/errorHandler')

const app = express()
const port = process.env.PORT || 5000

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}))
app.use(express.json())

let databasePromise

async function ensureDatabase(request, response, next) {
  try {
    if (!databasePromise) {
      databasePromise = connectDatabase()
    }
    await databasePromise
    next()
  } catch (error) {
    next(error)
  }
}

app.use('/api', ensureDatabase)
app.use('/api', healthRouter)
app.use('/api/products', productRouter)
app.use(errorHandler)

async function startServer() {
  try {
    const connection = await connectDatabase()

    console.log(`MongoDB conectado a ${connection.name}`)

    app.listen(port, () => {
      console.log(`Servidor disponible en http://localhost:${port}`)
    })
  } catch (error) {
    console.error('No se pudo iniciar el servidor:', error.message)
    process.exitCode = 1
  }
}

async function stopServer() {
  await disconnectDatabase()
  process.exit(0)
}

process.on('SIGINT', stopServer)
process.on('SIGTERM', stopServer)

if (require.main === module) {
  startServer()
}

module.exports = app
