function Footer({ onOpenStore }) {
  return (
    <footer className="border-t border-[#41484d] bg-[#283044] text-[#eef0ff]">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-bold">ARKO</p>
            <p className="mt-3 max-w-xs text-sm leading-6 text-[#c0c7ce]">Electrónica seleccionada con soporte técnico cercano en España.</p>
          </div>
          <div>
            <p className="font-semibold">Navegación</p>
            <div className="mt-3 flex flex-col gap-2 text-sm text-[#c0c7ce]">
              <a href="/#inicio" onClick={(event) => { event.preventDefault(); onOpenStore('/#inicio') }} className="hover:underline">Inicio</a>
              <a href="/#productos" onClick={(event) => { event.preventDefault(); onOpenStore('/#productos') }} className="hover:underline">Productos</a>
              <a href="/#sobre-nosotros" onClick={(event) => { event.preventDefault(); onOpenStore('/#sobre-nosotros') }} className="hover:underline">Sobre nosotros</a>
              <a href="/#faq" onClick={(event) => { event.preventDefault(); onOpenStore('/#faq') }} className="hover:underline">FAQ</a>
            </div>
          </div>
          <div>
            <p className="font-semibold">Contacto</p>
            <div className="mt-3 flex flex-col gap-2 text-sm text-[#c0c7ce]">
              <span>hola@arko.es</span>
              <span>+34 910 482 190</span>
              <span>Madrid, España</span>
            </div>
          </div>
          <div>
            <p className="font-semibold">Horario</p>
            <p className="mt-3 text-sm text-[#c0c7ce]">Lunes a viernes<br />09:00 a 20:00 h</p>
          </div>
        </div>
        <div className="mt-8 border-t border-[#41484d] pt-6 text-sm text-[#c0c7ce]">
          © 2026 ARKO Tecnología S.L. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}

export default Footer
