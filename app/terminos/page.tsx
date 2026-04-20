import { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Términos y Condiciones | Psicología & Talento",
  description: "Términos y condiciones de los servicios ofrecidos por Psicología & Talento - Psicotalento.",
}

export default function TerminosPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F8F7F3" }}>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-sage/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="Psicología & Talento Logo"
                width={48}
                height={48}
                className="w-12 h-12 object-contain"
              />
              <span
                className="text-lg font-serif tracking-wide hidden sm:block"
                style={{ color: "#C9A14A" }}
              >
                Psicología & Talento
              </span>
            </Link>
            <Link
              href="/"
              className="text-sm font-medium text-sage hover:text-botanical transition-colors"
            >
              Volver al inicio
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Page Title */}
          <div className="text-center mb-12">
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-serif mb-4"
              style={{ color: "#6F8F72" }}
            >
              Términos y Condiciones
            </h1>
            <div
              className="w-24 h-1 mx-auto rounded-full"
              style={{ backgroundColor: "#C9A14A" }}
            />
          </div>

          {/* Intro Text */}
          <p
            className="text-center text-lg mb-12 max-w-2xl mx-auto"
            style={{ color: "#6F8F72" }}
          >
            A continuación, se detallan las condiciones generales aplicables a
            los servicios ofrecidos por Psicología & Talento.
          </p>

          {/* Legal Content Card */}
          <div
            className="bg-white rounded-2xl p-8 sm:p-12 shadow-lg"
            style={{ boxShadow: "0 10px 40px rgba(163, 177, 138, 0.1)" }}
          >
            <h2
              className="text-xl sm:text-2xl font-serif mb-8 pb-4 border-b"
              style={{ color: "#6F8F72", borderColor: "#DAD7CD" }}
            >
              Términos y Condiciones
            </h2>

            <div className="space-y-6 text-sage/80 leading-relaxed">
              <p>
                Los servicios ofrecidos por Psicotalento se brindan bajo
                criterios éticos, profesionales y de confidencialidad, conforme
                a la normativa vigente del ejercicio de la psicología en Costa
                Rica.
              </p>

              <p>
                La información compartida durante los procesos de atención
                psicológica es confidencial, salvo en situaciones contempladas
                por la ley.
              </p>

              <p>
                Las citas deben ser agendadas y pagadas previamente y están
                sujetas a disponibilidad.
              </p>

              <p>
                Las cancelaciones deben realizarse con al menos 24 horas de
                anticipación.
              </p>
            </div>
          </div>

          {/* Back Link */}
          <div className="text-center mt-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sage hover:text-botanical transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Volver al inicio
            </Link>
          </div>
        </div>
      </main>

      {/* Simple Footer */}
      <footer
        className="py-8 border-t"
        style={{ borderColor: "#DAD7CD", backgroundColor: "#F5F5F0" }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sage/60 text-sm">
              © {new Date().getFullYear()} Psicología & Talento - Psicotalento.
              Todos los derechos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <Link
                href="/terminos"
                className="text-botanical font-medium"
              >
                Términos y Condiciones
              </Link>
              <Link
                href="/privacidad"
                className="text-sage/60 hover:text-botanical transition-colors"
              >
                Política de Privacidad
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
