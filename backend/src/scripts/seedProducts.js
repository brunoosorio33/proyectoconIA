require('dotenv').config()

const { connectDatabase, disconnectDatabase } = require('../config/database')
const Product = require('../models/Product')

const products = [
  {
    name: 'Arko Phone 16 Pro',
    description: 'Nuestro buque insignia en titanio grado 5. Diseñado para fotografía computacional y rendimiento sostenido.',
    category: 'Smartphones',
    price: 1099,
    stock: 12,
    imageUrl: '/images/products/arko-phone-16-pro.jpg',
  },
  {
    name: 'Arko Phone Air 5G',
    description: 'Ligereza extrema de 7,1 mm con conectividad 5G global y batería de alta densidad para toda la jornada.',
    category: 'Smartphones',
    price: 649,
    stock: 18,
    imageUrl: '/images/products/arko-phone-air-5g.jpg',
  },
  {
    name: 'ArkoBook Pro 14 M4',
    description: 'Estación de trabajo portátil con chasis mecanizado CNC y calibración de color de fábrica.',
    category: 'Portátiles',
    price: 1599,
    stock: 8,
    imageUrl: '/images/products/arkobook-pro-14-m4.jpg',
  },
  {
    name: 'ArkoBook Air 13',
    description: 'Portabilidad absoluta sin ventiladores. Silencioso, resistente y listo para trabajar en cualquier lugar.',
    category: 'Portátiles',
    price: 999,
    stock: 10,
    imageUrl: '/images/products/arkobook-air-13.jpg',
  },
  {
    name: 'Arko Studio ANC Pro',
    description: 'Auriculares circunmaurales con cancelación de ruido adaptativa y almohadillas de espuma viscoelástica.',
    category: 'Auriculares',
    price: 249,
    stock: 20,
    imageUrl: '/images/products/arko-studio-anc-pro.jpg',
  },
  {
    name: 'Arko Pods Acoustic',
    description: 'Sonido nítido en formato de bolsillo con tres micrófonos por auricular para llamadas claras en exteriores.',
    category: 'Auriculares',
    price: 139,
    stock: 24,
    imageUrl: '/images/products/arko-pods-acoustic.jpg',
  },
  {
    name: 'Arko Watch Titan S3',
    description: 'Reloj deportivo y urbano con cristal de zafiro, métricas avanzadas de recuperación y pagos NFC.',
    category: 'Smartwatches',
    price: 329,
    stock: 14,
    imageUrl: '/images/products/arko-watch-titan-s3.jpg',
  },
  {
    name: 'Arko Tab Studio 11',
    description: 'Lienzo digital de precisión con pantalla OLED de 120 Hz y soporte magnético para lápiz incluido.',
    category: 'Tablets',
    price: 579,
    stock: 9,
    imageUrl: '/images/products/arko-tab-studio-11.jpg',
  },
  {
    name: 'Arko Dock Thunderbolt 4',
    description: 'Centraliza tu escritorio con un único cable: carga tu portátil a 96 W y conecta dos monitores 4K.',
    category: 'Accesorios tecnológicos',
    price: 119,
    stock: 16,
    imageUrl: '/images/products/arko-dock-thunderbolt-4.jpg',
  },
]

async function seedProducts() {
  try {
    await connectDatabase()

    let created = 0
    let updated = 0

    for (const product of products) {
      const result = await Product.updateOne(
        { name: product.name },
        { $set: product },
        { upsert: true, runValidators: true },
      )

      if (result.upsertedCount > 0) created += 1
      if (result.modifiedCount > 0) updated += 1
    }

    console.log(`Catálogo preparado: ${created} creados, ${updated} actualizados, ${products.length} referencias revisadas.`)
  } catch (error) {
    console.error(`Error preparando catálogo: ${error.message}`)
    process.exitCode = 1
  } finally {
    await disconnectDatabase()
  }
}

seedProducts()
