"use client"

import { useState } from "react"
import Link from "next/link"
import { Phone, Mail, MapPin, Monitor } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Contact() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    mensaje: "",
  })
  const [acceptedTerms, setAcceptedTerms] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const message = `Hola, mi nombre es ${formData.nombre}.%0A%0ACorreo: ${formData.email}%0ATeléfono: ${formData.telefono}%0A%0AMensaje: ${formData.mensaje}`
    window.open(`https://wa.me/50683110438?text=${message}`, "_blank")
  }

  return (
    <section
      id="contacto"
      className="relative py-20 lg:py-32 overflow-hidden"
      style={{
        backgroundColor: "#6F8F72",
      }}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-serif mb-4 text-white"
          >
            Contacto
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto">
            Estamos aquí para acompañarte en tu proceso. Agenda tu cita o déjanos tu información.
          </p>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full mt-6" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label 
                  htmlFor="nombre" 
                  className="block text-sm font-medium text-sage mb-2"
                >
                  Nombre completo
                </label>
                <input
                  type="text"
                  id="nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-sage-light bg-beige/30 text-foreground placeholder:text-sage/50 focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage transition-all"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <label 
                  htmlFor="email" 
                  className="block text-sm font-medium text-sage mb-2"
                >
                  Correo electrónico
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-sage-light bg-beige/30 text-foreground placeholder:text-sage/50 focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage transition-all"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label 
                  htmlFor="telefono" 
                  className="block text-sm font-medium text-sage mb-2"
                >
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="telefono"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-sage-light bg-beige/30 text-foreground placeholder:text-sage/50 focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage transition-all"
                  placeholder="+506 0000 0000"
                />
              </div>

              <div>
                <label 
                  htmlFor="mensaje" 
                  className="block text-sm font-medium text-sage mb-2"
                >
                  Mensaje
                </label>
                <textarea
                  id="mensaje"
                  value={formData.mensaje}
                  onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-sage-light bg-beige/30 text-foreground placeholder:text-sage/50 focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage transition-all resize-none"
                  placeholder="¿En qué podemos ayudarte?"
                />
              </div>

              {/* Legal Acceptance Checkbox */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="acceptTerms"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  required
                  className="mt-1 w-4 h-4 rounded border-sage-light text-botanical focus:ring-sage/30 focus:ring-2 cursor-pointer"
                />
                <label 
                  htmlFor="acceptTerms" 
                  className="text-sm text-sage/70 leading-relaxed cursor-pointer"
                >
                  Acepto los{" "}
                  <Link 
                    href="/terminos" 
                    target="_blank"
                    className="text-botanical hover:text-gold underline underline-offset-2 transition-colors"
                  >
                    Términos y Condiciones
                  </Link>{" "}
                  y la{" "}
                  <Link 
                    href="/privacidad" 
                    target="_blank"
                    className="text-botanical hover:text-gold underline underline-offset-2 transition-colors"
                  >
                    Política de Privacidad
                  </Link>
                  .
                </label>
              </div>

              <Button
                type="submit"
                className="w-full bg-gold hover:bg-gold/90 text-white rounded-full py-6 text-base shadow-md hover:shadow-lg transition-all duration-300"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Contactar por WhatsApp
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Card */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 
                className="text-xl font-serif mb-6"
                style={{ color: '#6F8F72' }}
              >
                Información de contacto
              </h3>

              <div className="space-y-6">
                <a
                  href="https://wa.me/50683110438"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center transition-colors group-hover:bg-sage"
                    style={{ backgroundColor: '#DAD7CD' }}
                  >
                    <Phone className="w-5 h-5 text-botanical group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs text-sage/60 uppercase tracking-wide">WhatsApp</p>
                    <p className="text-sage font-medium">+506 8311 0438</p>
                  </div>
                </a>

                <a
                  href="mailto:dracalderon@psicotalento.com"
                  className="flex items-center gap-4 group"
                >
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center transition-colors group-hover:bg-sage"
                    style={{ backgroundColor: '#DAD7CD' }}
                  >
                    <Mail className="w-5 h-5 text-botanical group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs text-sage/60 uppercase tracking-wide">Correo</p>
                    <p className="text-sage font-medium">dracalderon@psicotalento.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: '#DAD7CD' }}
                  >
                    <MapPin className="w-5 h-5 text-botanical" />
                  </div>
                  <div>
                    <p className="text-xs text-sage/60 uppercase tracking-wide">Ubicación</p>
                    <p className="text-sage font-medium">Costa Rica</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: '#DAD7CD' }}
                  >
                    <Monitor className="w-5 h-5 text-botanical" />
                  </div>
                  <div>
                    <p className="text-xs text-sage/60 uppercase tracking-wide">Modalidad</p>
                    <p className="text-sage font-medium">Virtual y presencial con cita previa</p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA Card */}
            <div 
              className="rounded-2xl p-8 text-center"
              style={{ backgroundColor: '#DAD7CD' }}
            >
              <div className="w-16 h-16 rounded-full bg-botanical/20 flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-botanical"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <h4 className="text-xl font-serif text-botanical mb-2">
                Agenda tu cita
              </h4>
              <p className="text-botanical/80 text-sm mb-6">
                Respuesta rápida por WhatsApp
              </p>
              <Button
                asChild
                className="bg-botanical hover:bg-botanical/90 text-white rounded-full px-8 py-5 font-medium shadow-lg"
              >
                <a
                  href="https://wa.me/50683110438?text=Hola,%20me%20gustaría%20agendar%20una%20cita"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Iniciar conversación
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
