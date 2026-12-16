const express = require('express')
const mongoose = require('mongoose')

const router = express.Router()

router.get('/health', (request, response) => {
  const connected = mongoose.connection.readyState === 1

  response.status(connected ? 200 : 503).json({
    ok: connected,
    database: mongoose.connection.name || null,
  })
})

module.exports = router
