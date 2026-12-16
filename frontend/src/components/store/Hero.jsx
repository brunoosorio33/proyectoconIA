import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const slides = [
  {
    label: 'Ingeniería seleccionada',
    title: 'Tecnología esencial diseñada para durar',
    description: 'Dispositivos seleccionados con garantía oficial de 3 años y atención técnica desde España.',
  },
  {
    label: 'Promoción destacada',
    title: 'Sonido claro sin ruido exterior',
    description: 'Audio seleccionado para concentrarse, viajar y trabajar con comodidad.',
  },
  {
    label: 'Novedades 2026',
    title: 'Potencia y diseño para cada flujo de trabajo',
    description: 'Descubre nuevas propuestas de portátiles, smartphones y accesorios.',
  },
]

function Hero({ products = [] }) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const slide = slides[currentSlide]
  const slideImages = [
    {
      src: '/images/products/arko-phone-16-pro-complete.jpg',
      position: 'center 54%',
    },
    {
      src: products.find((product) => product.category === 'Auriculares')?.imageUrl || '/images/products/arko-studio-anc-pro.jpg',
      position: 'center 52%',
    },
    {
      src: products.find((product) => product.category === 'Portátiles')?.imageUrl || '/images/products/arkobook-pro-14-m4.jpg',
      position: 'center 54%',
    },
  ]
  const heroImage = slideImages[currentSlide]

  function previousSlide() {
    setCurrentSlide((current) => (current - 1 + slides.length) % slides.length)
  }

  function nextSlide() {
    setCurrentSlide((current) => (current + 1) % slides.length)
  }

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slides.length)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <section id="inicio" className="border-b border-[#c0c7ce] bg-[#f2f3ff]">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16">
        <div className="grid h-165.5 grid-cols-1 grid-rows-[256px_350px_56px] overflow-hidden rounded-lg border border-[#c0c7ce] bg-white lg:h-130 lg:grid-cols-12 lg:grid-rows-[464px_56px]">
          <div className="order-2 flex h-full flex-col justify-center overflow-hidden p-5 md:p-8 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:order-1 lg:p-12">
            <p className="mb-4 w-fit rounded-sm bg-[#eaedff] px-3 py-1 font-mono text-xs font-semibold uppercase text-[#00374e]">
              {slide.label}
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">{slide.title}</h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#41484d] md:text-lg">{slide.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#productos" className="inline-flex items-center gap-2 rounded-sm bg-[#00374e] px-5 py-3 font-semibold text-white hover:bg-[#0051d5]">
                Explorar catálogo
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href="#sobre-nosotros" className="rounded-sm border border-[#c0c7ce] bg-white px-5 py-3 font-semibold hover:border-[#00374e]">
                Conocer ARKO
              </a>
            </div>
          </div>

          <div className="order-1 h-64 overflow-hidden bg-[#eaedff] lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:order-2 lg:h-full">
            <img
              key={heroImage.src}
              src={heroImage.src}
              alt={slide.title}
              className="hero-slide-image h-full w-full object-cover"
              style={{ objectPosition: heroImage.position }}
              onError={(event) => {
                event.currentTarget.src = '/images/products/arko-phone-16-pro.jpg'
              }}
            />
          </div>

          <div className="order-3 col-span-full row-start-3 flex h-14 items-center justify-between border-t border-[#c0c7ce] px-5 py-3 lg:row-start-2">
            <div className="flex gap-2" role="tablist" aria-label="Seleccionar diapositiva">
              {slides.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={currentSlide === index}
                  aria-label={`Diapositiva ${index + 1}`}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full ${currentSlide === index ? 'w-8 bg-[#00374e]' : 'w-2 bg-[#c0c7ce]'}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={previousSlide} aria-label="Diapositiva anterior" className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#c0c7ce]"><ArrowLeft size={18} /></button>
              <button type="button" onClick={nextSlide} aria-label="Diapositiva siguiente" className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#c0c7ce]"><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
