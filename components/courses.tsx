"use client"

import { Target, Eye, Leaf, Brain } from "lucide-react"

export function WhyPsicotalento() {
  return (
    <section
      id="nosotros"
      className="relative py-20 lg:py-32 overflow-hidden"
      style={{
        backgroundColor: "#F5F5F0",
      }}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-serif mb-4"
            style={{ color: '#6F8F72' }}
          >
            ¿Por qué Psicotalento?
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
          {/* Left: Why text */}
          <div className="space-y-6">
            <p 
              className="text-xl sm:text-2xl font-serif leading-relaxed"
              style={{ color: '#6F8F72' }}
            >
              El desarrollo humano no puede sostenerse sin una base emocional sólida.
            </p>
            
            <p className="text-sage/80 leading-relaxed">
              Muchas personas buscan rendir más, aprender más o liderar mejor, sin comprender lo que están sosteniendo emocionalmente. 
            </p>
            
            <p className="text-sage/80 leading-relaxed">
              Este espacio integra <strong className="text-botanical">psicología clínica</strong>, <strong className="text-botanical">psicopedagogía</strong> y <strong className="text-botanical">gestión del talento humano</strong> para trabajar no solo el síntoma o el resultado, sino la raíz que lo sostiene.
            </p>

            {/* Tagline */}
            <div 
              className="mt-8 p-6 rounded-xl border-l-4"
              style={{ 
                backgroundColor: 'rgba(163, 177, 138, 0.1)',
                borderColor: '#C9A14A'
              }}
            >
              <p 
                className="text-lg font-serif italic"
                style={{ color: '#6F8F72' }}
              >
                {"\"Crecer también implica aprender a sostenerse.\""}
              </p>
            </div>
          </div>

          {/* Right: Logo Meaning */}
          <div 
            className="rounded-2xl p-8"
            style={{ backgroundColor: 'rgba(163, 177, 138, 0.15)' }}
          >
            <h3 
              className="text-xl font-serif mb-6"
              style={{ color: '#6F8F72' }}
            >
              Significado del Logo
            </h3>

            <div className="space-y-6">
              {/* Panda */}
              <div className="flex gap-4">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: '#DAD7CD' }}
                >
                  <Brain className="w-6 h-6 text-botanical" />
                </div>
                <div>
                  <h4 className="font-serif text-botanical font-medium mb-1">El oso panda</h4>
                  <p className="text-sage/80 text-sm leading-relaxed">
                    Representa la calma, la regulación emocional y la fortaleza tranquila. Simboliza que la calma también es fortaleza, no todo requiere reacción inmediata, y la sensibilidad no es debilidad.
                  </p>
                </div>
              </div>

              {/* Bamboo */}
              <div className="flex gap-4">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: '#DAD7CD' }}
                >
                  <Leaf className="w-6 h-6 text-botanical" />
                </div>
                <div>
                  <h4 className="font-serif text-botanical font-medium mb-1">El bambú</h4>
                  <p className="text-sage/80 text-sm leading-relaxed">
                    Es una metáfora del desarrollo humano. Crece primero en sus raíces antes de ser visible, y tiene la capacidad de adaptarse sin quebrarse. Representa crecimiento interno, flexibilidad emocional y resiliencia.
                  </p>
                </div>
              </div>

              {/* Combined */}
              <div 
                className="mt-6 pt-6 border-t"
                style={{ borderColor: 'rgba(163, 177, 138, 0.3)' }}
              >
                <p 
                  className="text-center font-serif text-lg"
                  style={{ color: '#C9A14A' }}
                >
                  Raíces firmes. Mente flexible.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-sage-light/20">
            <div className="flex items-center gap-3 mb-4">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: '#DAD7CD' }}
              >
                <Target className="w-5 h-5 text-botanical" />
              </div>
              <h3 
                className="text-xl font-serif"
                style={{ color: '#6F8F72' }}
              >
                Misión
              </h3>
            </div>
            <p className="text-sage/80 leading-relaxed">
              Brindar acompañamiento psicológico y estratégico que fortalezca la salud emocional y el desarrollo del talento humano, promoviendo procesos de crecimiento sostenibles en personas y organizaciones.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-sage-light/20">
            <div className="flex items-center gap-3 mb-4">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: '#DAD7CD' }}
              >
                <Eye className="w-5 h-5 text-botanical" />
              </div>
              <h3 
                className="text-xl font-serif"
                style={{ color: '#6F8F72' }}
              >
                Visión
              </h3>
            </div>
            <p className="text-sage/80 leading-relaxed">
              Ser un referente en la integración de la psicología clínica y la gestión del talento humano, impulsando entornos personales y organizacionales más conscientes, saludables y sostenibles.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
