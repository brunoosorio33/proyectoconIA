require('dotenv').config()

const mongoose = require('mongoose')
const { connectDatabase, disconnectDatabase } = require('../config/database')

async function checkConnection() {
  try {
    const connection = await connectDatabase()
    const database = connection.db

    console.log(`Conexión correcta a: ${database.databaseName}`)

    const collectionNames = await database
      .listCollections({}, { nameOnly: true })
      .toArray()

    const names = collectionNames.map((collection) => collection.name)
    const productsExists = names.includes('products')

    if (!productsExists) {
      console.log('La colección products no existe todavía.')
      await disconnectDatabase()
      process.exitCode = 2
      return
    }

    const productCount = await database.collection('products').countDocuments({})
    console.log(`Colección products encontrada. Documentos existentes: ${productCount}`)

    await disconnectDatabase()
  } catch (error) {
    console.error(`Comprobación fallida: ${error.message}`)
    await mongoose.disconnect()
    process.exitCode = 1
  }
}

checkConnection()
