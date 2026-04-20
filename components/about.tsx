"use client"

import Image from "next/image"
import { Heart, Brain, Leaf } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Comprensión profunda",
    description: "Del mundo emocional que sustenta cada proceso de desarrollo.",
  },
  {
    icon: Brain,
    title: "Intervención basada en evidencia",
    description: "Abordaje clínico con respaldo científico y técnico.",
  },
  {
    icon: Leaf,
    title: "Integración del desarrollo",
    description: "Humano en contextos personales y organizacionales.",
  },
]

export function About() {
  return (
    <section
      id="sobre-mi"
      className="relative py-20 lg:py-32 overflow-hidden"
      style={{
        backgroundColor: "#DAD7CD",
      }}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-serif mb-4"
            style={{ color: '#6F8F72' }}
          >
            Sobre mí
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Photo */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/ana.jpeg"
                alt="Dra. Ana Calderón - Psicóloga Clínica"
                width={600}
                height={500}
                className="w-full h-auto object-cover"
              />
              {/* Soft overlay gradient */}
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "linear-gradient(to top, rgba(163,177,138,0.1) 0%, transparent 30%)",
                }}
              />
            </div>
            
            {/* Decorative frame accent */}
            <div 
              className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl -z-10"
              style={{ backgroundColor: '#A3B18A' }}
            />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p 
                className="text-xl sm:text-2xl font-serif leading-relaxed"
                style={{ color: '#6F8F72' }}
              >
                Psicóloga Clínica, Psicopedagoga y Máster en Administración de Empresas con énfasis en Gestión del Talento Humano.
              </p>
              
              <div className="space-y-4 text-foreground/80 leading-relaxed">
                <p>
                  A lo largo de mi trayectoria profesional he integrado el trabajo clínico con la gestión del talento humano, comprendiendo que muchas de las dificultades en el desempeño, el aprendizaje y las relaciones laborales tienen una base emocional que no siempre es abordada.
                </p>
                <p>
                  Desde esta visión nace <strong className="text-botanical">Psicotalento</strong>, como un espacio donde acompaño procesos de transformación personal y profesional, fortaleciendo la regulación emocional como base del crecimiento sostenible.
                </p>
              </div>
            </div>

            {/* My Approach Section */}
            <div className="pt-4">
              <h3 
                className="text-lg font-serif mb-4"
                style={{ color: '#6F8F72' }}
              >
                Mi enfoque se basa en:
              </h3>
              
              {/* Value Cards */}
              <div className="grid sm:grid-cols-3 gap-4">
                {values.map((value) => (
                  <div
                    key={value.title}
                    className="bg-white/80 backdrop-blur-sm rounded-xl p-5 shadow-sm border border-sage-light/30 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                  >
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center mb-3"
                      style={{ backgroundColor: '#F8F7F3' }}
                    >
                      <value.icon className="w-5 h-5 text-botanical" />
                    </div>
                    <h4 className="font-serif text-botanical font-medium mb-2 text-sm">
                      {value.title}
                    </h4>
                    <p className="text-foreground/70 text-xs leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
