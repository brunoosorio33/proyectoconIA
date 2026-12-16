const baseUrl = process.env.API_URL || 'http://localhost:5000/api'

async function request(path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })

  const body = await response.json().catch(() => null)
  return { status: response.status, body }
}

function assert(condition, message) {
  if (!condition) throw new Error(message)
}

async function run() {
  const initial = await request('/products')
  assert(initial.status === 200, 'GET /api/products debe devolver 200')
  assert(Array.isArray(initial.body), 'GET /api/products debe devolver un array')
  const initialCount = initial.body.length

  const temporaryProduct = {
    name: `Producto prueba fase 8 ${Date.now()}`,
    description: 'Documento temporal creado exclusivamente para las pruebas de calidad',
    category: 'Pruebas',
    price: 1,
    stock: 1,
    imageUrl: '',
  }

  let temporaryId = null

  try {
    const created = await request('/products', {
      method: 'POST',
      body: JSON.stringify(temporaryProduct),
    })
    assert(created.status === 201, 'POST /api/products debe devolver 201')
    temporaryId = created.body._id
    assert(Boolean(temporaryId), 'POST debe devolver el identificador creado')

    const readAll = await request('/products')
    assert(readAll.status === 200, 'GET /api/products debe seguir disponible')

    const readOne = await request(`/products/${temporaryId}`)
    assert(readOne.status === 200, 'GET /api/products/:id debe devolver 200')
    assert(readOne.body.name === temporaryProduct.name, 'GET individual debe devolver el producto creado')

    const updated = await request(`/products/${temporaryId}`, {
      method: 'PUT',
      body: JSON.stringify({ stock: 2 }),
    })
    assert(updated.status === 200, 'PUT /api/products/:id debe devolver 200')
    assert(updated.body.stock === 2, 'PUT debe aplicar la actualización')

    const invalid = await request('/products/id-invalido')
    assert(invalid.status === 400, 'ID inválido debe devolver 400')

    const missing = await request('/products/507f1f77bcf86cd799439011')
    assert(missing.status === 404, 'Producto inexistente debe devolver 404')

    const invalidData = await request('/products', {
      method: 'POST',
      body: JSON.stringify({ name: '', price: -1, stock: -1 }),
    })
    assert(invalidData.status === 400, 'Datos inválidos deben devolver 400')

    const deleted = await request(`/products/${temporaryId}`, { method: 'DELETE' })
    assert(deleted.status === 200, 'DELETE /api/products/:id debe devolver 200')
    temporaryId = null

    const final = await request('/products')
    assert(final.status === 200, 'GET final debe devolver 200')
    assert(final.body.length === initialCount, 'El conteo final debe coincidir con el inicial')

    console.log(`Prueba fase 8 completada: ${initialCount} productos iniciales y finales, CRUD correcto.`)
  } finally {
    if (temporaryId) {
      await request(`/products/${temporaryId}`, { method: 'DELETE' })
    }
  }
}

run().catch((error) => {
  console.error(`Prueba fase 8 fallida: ${error.message}`)
  process.exitCode = 1
})
