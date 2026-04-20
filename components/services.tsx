"use client"

import Image from "next/image"
import { Stethoscope, FileText, GraduationCap, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const clinicalServices = [
  {
    icon: Stethoscope,
    title: "Atención Psicológica Clínica",
    description: "Evaluación, diagnóstico e intervención en salud mental.",
    items: ["Ansiedad", "Depresión", "Procesos de duelo", "Estrés y agotamiento emocional", "Regulación emocional"],
  },
  {
    icon: FileText,
    title: "Informes y Peritajes",
    description: "Elaboración de informes técnicos psicológicos para procesos legales y organizacionales.",
    items: ["Hostigamiento laboral", "Acoso sexual", "Conflictos organizacionales", "Procesos legales"],
  },
  {
    icon: GraduationCap,
    title: "Psicopedagogía",
    description: "Evaluación y diagnóstico de dificultades de aprendizaje en niños y adolescentes.",
    items: ["TDAH", "Trastornos del desarrollo", "Depresión infantil", "Ansiedad por separación", "Bullying"],
  },
]

const orgServices = [
  {
    title: "Consultoría Organizacional",
    description: "Diagnóstico organizacional, clima y cultura, desarrollo de talento y estrategias de bienestar laboral.",
  },
  {
    title: "Capacitaciones y Charlas",
    description: "Regulación emocional, liderazgo consciente, prevención del burnout, comunicación efectiva.",
  },
  {
    title: "Coaching y Liderazgo",
    description: "Acompañamiento individual para líderes en regulación emocional, toma de decisiones y manejo de equipos.",
  },
  {
    title: "Hostigamiento y Acoso Laboral",
    description: "Debido proceso, investigación, seguimiento, análisis técnico y elaboración de informes.",
  },
]

export function Services() {
  return (
    <section
      id="servicios"
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Bamboo Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/bamboo-bg.png"
          alt=""
          fill
          className="object-cover"
          aria-hidden="true"
        />
        {/* Soft overlay for better text readability */}
        <div 
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, rgba(248,247,243,0.5) 0%, rgba(248,247,243,0.3) 50%, rgba(248,247,243,0.5) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-serif mb-4"
            style={{ color: '#6F8F72' }}
          >
            Servicios
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
        </div>

        {/* Area 1: Clinical Services */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#DAD7CD' }}
            >
              <Stethoscope className="w-5 h-5 text-botanical" />
            </div>
            <h3 
              className="text-xl sm:text-2xl font-serif"
              style={{ color: '#6F8F72' }}
            >
              Área 1: Psicología Clínica y Psicopedagogía
            </h3>
          </div>
          
          <p className="text-sage/80 mb-8 max-w-3xl">
            Acompañamiento integral en salud emocional y procesos de aprendizaje, dirigido a niños, adolescentes y adultos.
          </p>

          {/* Clinical Service Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clinicalServices.map((service, index) => (
              <div
                key={service.title}
                className="group bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-sage-light/20 hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Icon */}
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: '#DAD7CD' }}
                >
                  <service.icon className="w-6 h-6 text-botanical" />
                </div>

                {/* Title */}
                <h4 
                  className="text-lg font-serif mb-2"
                  style={{ color: '#6F8F72' }}
                >
                  {service.title}
                </h4>

                {/* Description */}
                <p className="text-sage/70 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Items */}
                <ul className="space-y-1.5">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-sage/80">
                      <span 
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: '#C9A14A' }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Area 2: Organizational Services */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-8">
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#DAD7CD' }}
            >
              <Building2 className="w-5 h-5 text-botanical" />
            </div>
            <h3 
              className="text-xl sm:text-2xl font-serif"
              style={{ color: '#6F8F72' }}
            >
              Área 2: Gestión del Talento Humano
            </h3>
          </div>
          
          <p className="text-sage/80 mb-8 max-w-3xl">
            Servicios dirigidos a organizaciones que buscan fortalecer el desarrollo humano, el liderazgo y la cultura organizacional.
          </p>

          {/* Org Service Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {orgServices.map((service) => (
              <div
                key={service.title}
                className="bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-sm border border-sage-light/20 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <h4 
                  className="text-base font-serif mb-2"
                  style={{ color: '#6F8F72' }}
                >
                  {service.title}
                </h4>
                <p className="text-sage/70 text-xs leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Differential */}
        <div 
          className="rounded-2xl p-8 text-center"
          style={{ backgroundColor: 'rgba(163, 177, 138, 0.2)' }}
        >
          <h4 
            className="text-xl font-serif mb-3"
            style={{ color: '#6F8F72' }}
          >
            Diferencial Psicotalento
          </h4>
          <p className="text-sage/80 max-w-2xl mx-auto mb-6">
            Psicotalento integra dos mundos: la salud emocional de la persona y el desarrollo del talento en las organizaciones, abordando la raíz emocional que impacta tanto el bienestar como el desempeño.
          </p>
          <Button
            asChild
            className="bg-gold hover:bg-gold/90 text-white rounded-full px-8 py-5 shadow-md hover:shadow-lg transition-all duration-300"
          >
            <a
              href="https://wa.me/50683110438?text=Hola,%20quiero%20información%20sobre%20los%20servicios"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                className="w-4 h-4 mr-2"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Agendar consulta
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
