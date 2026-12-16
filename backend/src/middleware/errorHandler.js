function errorHandler(error, request, response, next) {
  if (response.headersSent) {
    return next(error)
  }

  if (error.name === 'ValidationError') {
    const errors = Object.values(error.errors).map((item) => item.message)
    return response.status(400).json({ message: 'Datos del producto inválidos', errors })
  }

  if (error.name === 'CastError') {
    return response.status(400).json({ message: 'El identificador no es válido' })
  }

  console.error(error)
  return response.status(500).json({ message: 'Error interno del servidor' })
}

module.exports = errorHandler
