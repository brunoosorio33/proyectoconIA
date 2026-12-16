const mongoose = require('mongoose')
const Product = require('../models/Product')

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id)
}

async function getProducts(request, response, next) {
  try {
    const products = await Product.find().sort({ createdAt: -1 })
    response.status(200).json(products)
  } catch (error) {
    next(error)
  }
}

async function getProductById(request, response, next) {
  try {
    if (!isValidId(request.params.id)) {
      return response.status(400).json({ message: 'El identificador no es válido' })
    }

    const product = await Product.findById(request.params.id)

    if (!product) {
      return response.status(404).json({ message: 'Producto no encontrado' })
    }

    return response.status(200).json(product)
  } catch (error) {
    return next(error)
  }
}

async function createProduct(request, response, next) {
  try {
    const product = await Product.create(request.body)
    response.status(201).json(product)
  } catch (error) {
    next(error)
  }
}

async function updateProduct(request, response, next) {
  try {
    if (!isValidId(request.params.id)) {
      return response.status(400).json({ message: 'El identificador no es válido' })
    }

    const product = await Product.findByIdAndUpdate(
      request.params.id,
      request.body,
      { returnDocument: 'after', runValidators: true },
    )

    if (!product) {
      return response.status(404).json({ message: 'Producto no encontrado' })
    }

    return response.status(200).json(product)
  } catch (error) {
    return next(error)
  }
}

async function deleteProduct(request, response, next) {
  try {
    if (!isValidId(request.params.id)) {
      return response.status(400).json({ message: 'El identificador no es válido' })
    }

    const product = await Product.findByIdAndDelete(request.params.id)

    if (!product) {
      return response.status(404).json({ message: 'Producto no encontrado' })
    }

    return response.status(200).json({ message: 'Producto eliminado' })
  } catch (error) {
    return next(error)
  }
}

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
}
