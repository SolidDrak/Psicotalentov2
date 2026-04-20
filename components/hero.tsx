"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Bamboo Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/bamboo-bg.png"
          alt=""
          fill
          className="object-cover"
          priority
          aria-hidden="true"
        />
        {/* Soft overlay for better text readability */}
        <div 
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, rgba(248,247,243,0.4) 0%, rgba(248,247,243,0.2) 50%, rgba(248,247,243,0.3) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <p 
                className="text-sm sm:text-base uppercase tracking-widest mb-2"
                style={{ color: '#C9A14A' }}
              >
                Psicología & Talento – Psicotalento
              </p>
              <h1 
                className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-tight text-balance"
                style={{ color: '#6F8F72' }}
              >
                La raíz emocional del desarrollo humano
              </h1>
              <p className="text-lg sm:text-xl text-sage tracking-wide mt-4">
                Raíces firmes. Mente flexible.
              </p>
            </div>

            <p className="text-base sm:text-lg text-sage/80 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Acompaño procesos de salud emocional y desarrollo del talento desde una mirada integral, combinando psicología clínica, psicopedagogía y gestión del talento humano.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="bg-gold hover:bg-gold/90 text-white rounded-full px-8 py-6 text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                <a
                  href="https://wa.me/50683110438?text=Hola,%20me%20gustaría%20agendar%20una%20cita"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Agendar por WhatsApp
                </a>
              </Button>
              
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-2 border-sage text-sage hover:bg-sage/10 rounded-full px-8 py-6 text-base transition-all duration-300"
              >
                <Link href="#servicios">
                  Conoce mis servicios
                </Link>
              </Button>
            </div>
          </div>

          {/* Floating Panda Logo - with Circle Container */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Soft glow behind panda */}
            <div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-20 blur-3xl"
              style={{ backgroundColor: '#A3B18A' }}
            />

            {/* Main floating panda with circle container */}
            <div className="relative animate-float-slow">
              {/* Dashed circle border */}
              <div 
                className="absolute -inset-3 sm:-inset-4 lg:-inset-5 rounded-full"
                style={{ 
                  border: '2px dashed rgba(163, 177, 138, 0.4)',
                }}
              />
              
              {/* White circle container - tighter fit around logo */}
              <div 
                className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full flex items-center justify-center"
                style={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 0 40px rgba(163, 177, 138, 0.1)',
                }}
              >
                {/* Logo inside the circle - bigger */}
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-[340px] lg:h-[340px]">
                  <Image
                    src="/images/logo.png"
                    alt="Psicología & Talento - Panda Logo"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
              
              {/* Soft shadow underneath */}
              <div 
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-64 h-10 rounded-full blur-2xl opacity-20"
                style={{ backgroundColor: '#6F8F72' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-sage/40 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-sage/60 rounded-full" />
        </div>
      </div>
    </section>
  )
}
