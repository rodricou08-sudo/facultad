import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-white">
      {/* Top nav */}
      <header className="border-b border-navy-100 bg-white/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-md bg-navy-800 flex items-center justify-center">
              <span className="text-gold-500 font-bold text-lg">M</span>
            </div>
            <div className="leading-tight">
              <p className="font-semibold text-navy-900">
                Modelo Equipamientos
              </p>
              <p className="text-xs text-navy-500">Muebles de oficina a medida</p>
            </div>
          </div>
          <Link
            href="/chat"
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-md bg-navy-800 text-white text-sm font-medium hover:bg-navy-900 transition"
          >
            Hablar con el asistente
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="flex-1 flex items-center bg-gradient-to-b from-white to-navy-50">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center w-full">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-100 text-gold-800 text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
              Asistente con IA
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-navy-900 leading-tight tracking-tight">
              Tu oficina perfecta,
              <br />
              <span className="text-gold-600">diseñada con IA</span>
            </h1>
            <p className="mt-6 text-lg text-navy-700 leading-relaxed max-w-lg">
              Contanos cómo es tu espacio, cuántas personas lo usan y qué
              necesitás. Nuestro Personal Shopper inteligente te recomienda los
              muebles ideales del catálogo de Modelo Equipamientos.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/chat"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-navy-800 text-white font-medium hover:bg-navy-900 transition shadow-lg shadow-navy-900/10"
              >
                Empezar a equipar mi oficina
                <svg
                  className="ml-2 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
              <a
                href="#como-funciona"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-navy-200 text-navy-800 font-medium hover:bg-navy-50 transition"
              >
                Cómo funciona
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6 text-sm text-navy-600">
              <div>
                <p className="text-2xl font-bold text-navy-900">15+</p>
                <p>productos en catálogo</p>
              </div>
              <div className="w-px h-10 bg-navy-200" />
              <div>
                <p className="text-2xl font-bold text-navy-900">A medida</p>
                <p>opción custom disponible</p>
              </div>
              <div className="w-px h-10 bg-navy-200 hidden sm:block" />
              <div className="hidden sm:block">
                <p className="text-2xl font-bold text-navy-900">Montevideo</p>
                <p>Uruguay</p>
              </div>
            </div>
          </div>

          {/* Mockup chat */}
          <div className="relative">
            <div className="absolute inset-0 bg-gold-200 rounded-2xl translate-x-4 translate-y-4 -z-10" />
            <div className="bg-white rounded-2xl shadow-xl border border-navy-100 overflow-hidden">
              <div className="bg-navy-800 px-5 py-3 flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-400" />
                  <span className="w-3 h-3 rounded-full bg-yellow-400" />
                  <span className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <p className="text-white text-xs font-medium ml-2">
                  Asistente Modelo Equipamientos
                </p>
              </div>
              <div className="p-5 space-y-3 bg-navy-50">
                <div className="bg-white rounded-lg rounded-tl-sm p-3 max-w-[85%] shadow-sm border border-navy-100">
                  <p className="text-sm text-navy-800">
                    Hola, soy tu asesor virtual. ¿Qué tipo de espacio necesitás
                    amueblar?
                  </p>
                </div>
                <div className="bg-navy-800 text-white rounded-lg rounded-tr-sm p-3 max-w-[85%] ml-auto">
                  <p className="text-sm">
                    Una oficina para 6 personas, presupuesto medio.
                  </p>
                </div>
                <div className="bg-white rounded-lg rounded-tl-sm p-3 max-w-[85%] shadow-sm border border-navy-100">
                  <p className="text-sm text-navy-800">
                    Excelente. ¿Priorizás ergonomía o diseño? ¿Necesitás también
                    sala de reuniones?
                  </p>
                </div>
                <div className="flex items-center gap-1 px-3">
                  <span className="typing-dot w-2 h-2 rounded-full bg-navy-400" />
                  <span className="typing-dot w-2 h-2 rounded-full bg-navy-400" />
                  <span className="typing-dot w-2 h-2 rounded-full bg-navy-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 text-center">
            Tres pasos para equipar tu espacio
          </h2>
          <p className="mt-4 text-center text-navy-600 max-w-2xl mx-auto">
            Nuestro Personal Shopper IA está entrenado con todo el catálogo de
            Modelo Equipamientos y entiende qué necesita cada tipo de oficina.
          </p>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              {
                num: "01",
                titulo: "Contanos tu necesidad",
                texto:
                  "Tipo de espacio, cantidad de personas, presupuesto y preferencias de estilo.",
              },
              {
                num: "02",
                titulo: "El asistente analiza",
                texto:
                  "Cruza tu información con el catálogo y filtra los productos que mejor calzan.",
              },
              {
                num: "03",
                titulo: "Recibís recomendaciones",
                texto:
                  "Productos puntuales con precio, características y por qué son ideales para vos.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="p-6 rounded-xl border border-navy-100 hover:border-gold-300 hover:shadow-md transition bg-white"
              >
                <p className="text-gold-600 font-bold text-sm">{item.num}</p>
                <h3 className="mt-2 text-xl font-semibold text-navy-900">
                  {item.titulo}
                </h3>
                <p className="mt-2 text-navy-600 text-sm leading-relaxed">
                  {item.texto}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/chat"
              className="inline-flex items-center px-8 py-4 rounded-md bg-gold-500 text-navy-900 font-semibold hover:bg-gold-600 transition shadow-md"
            >
              Probar el asistente ahora
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-900 text-navy-100 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center">
                <span className="text-gold-400 font-bold">M</span>
              </div>
              <p className="font-semibold text-white">Modelo Equipamientos</p>
            </div>
            <p className="mt-3 text-sm text-navy-300 max-w-md">
              Diseñamos y fabricamos muebles de oficina a medida. Con años de
              experiencia equipando empresas en todo el país.
            </p>
          </div>
          <div className="text-sm text-navy-300 space-y-1">
            <p>Montevideo, Uruguay</p>
            <p>
              <a
                href="https://modeloequipamientos.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-400 transition"
              >
                modeloequipamientos.com
              </a>
            </p>
            <p className="text-navy-500 text-xs mt-3">
              &copy; {new Date().getFullYear()} Modelo Equipamientos. Todos los
              derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
