const mongoose = require('mongoose')

async function connectDatabase() {
  const mongoUri = process.env.MONGO_URI
  const databaseName = process.env.MONGO_DB_NAME || 'TiendaArko'

  if (!mongoUri) {
    throw new Error('Falta MONGO_URI en las variables de entorno')
  }

  await mongoose.connect(mongoUri, {
    dbName: databaseName,
  })

  return mongoose.connection
}

async function disconnectDatabase() {
  await mongoose.disconnect()
}

module.exports = {
  connectDatabase,
  disconnectDatabase,
}
