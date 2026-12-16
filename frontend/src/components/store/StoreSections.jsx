import { Bolt, Headphones, ShieldCheck } from 'lucide-react'

const faqs = [
  ['¿Cuánto tarda en llegar mi pedido?', 'Los pedidos confirmados antes de las 17:00 se entregan en 24 a 48 horas laborables en península.'],
  ['¿Qué garantía tienen los productos?', 'Todos los dispositivos cuentan con 3 años de garantía oficial en España.'],
  ['¿Puedo devolver un producto?', 'Dispones de 30 días naturales desde la recepción para devolver el producto en su estado original.'],
  ['¿Cómo puedo contactar con ARKO?', 'Puedes escribir a hola@arko.es o llamar al +34 910 482 190.'],
]

function StoreSections() {
  return (
    <>
      <section id="sobre-nosotros" className="border-y border-[#c0c7ce] bg-[#f2f3ff] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase text-[#0051d5]">Sobre ARKO · Madrid</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Menos ruido, mejor ingeniería en cada dispositivo</h2>
              <p className="mt-5 leading-7 text-[#41484d]">
                ARKO selecciona electrónica de consumo probada en su laboratorio de Madrid, priorizando calidad, soporte y durabilidad.
              </p>
            </div>
            <div className="grid gap-4 lg:col-span-6">
              <video
                controls
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/images/products/arkobook-pro-14-m4.jpg"
                aria-label="Vídeo de tecnología y equipos de trabajo compatibles con ARKO"
                className="h-64 w-full rounded-lg border border-[#c0c7ce] bg-[#eaedff] object-cover md:h-80"
              >
                <source src="/videos/arko-tecnologia.mp4" type="video/mp4" />
                Tu navegador no admite la reproducción de vídeo HTML5.
              </video>
              <div className="grid gap-4 md:grid-cols-3">
              <article className="rounded-lg border border-[#c0c7ce] bg-white p-5">
                <ShieldCheck className="text-[#0051d5]" size={28} aria-hidden="true" />
                <h3 className="mt-3 font-semibold">Productos seleccionados</h3>
              </article>
              <article className="rounded-lg border border-[#c0c7ce] bg-white p-5">
                <Headphones className="text-[#0051d5]" size={28} aria-hidden="true" />
                <h3 className="mt-3 font-semibold">Atención especializada</h3>
              </article>
              <article className="rounded-lg border border-[#c0c7ce] bg-white p-5">
                <Bolt className="text-[#0051d5]" size={28} aria-hidden="true" />
                <h3 className="mt-3 font-semibold">Tecnología accesible</h3>
              </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="py-14 md:py-20">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <h2 className="text-center text-3xl font-semibold md:text-4xl">Preguntas frecuentes</h2>
          <div className="mt-8 flex flex-col gap-3">
            {faqs.map(([question, answer]) => (
              <details key={question} className="rounded-lg border border-[#c0c7ce] bg-white p-5">
                <summary className="cursor-pointer font-semibold">{question}</summary>
                <p className="mt-3 leading-7 text-[#41484d]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default StoreSections
