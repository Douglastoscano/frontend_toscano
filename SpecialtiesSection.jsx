import React from 'react';
import { Award, Target, Zap, Heart, CheckCircle } from 'lucide-react';

const SpecialtiesSection = () => {
  const specialties = [
    {
      icon: <Award className="h-12 w-12" />,
      title: 'Expertise Comprobado',
      description: 'Más de 15 años de experiencia en el mercado peruano',
      stats: '500+ empresas asesoradas',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Target className="h-12 w-12" />,
      title: 'Soluciones Personalizadas',
      description: 'Cada empresa es única, por eso nuestras soluciones también lo son',
      stats: '98% satisfacción del cliente',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: <Zap className="h-12 w-12" />,
      title: 'Tecnología Avanzada',
      description: 'Utilizamos las mejores herramientas digitales para optimizar procesos',
      stats: 'Automatización del 80%',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: <Heart className="h-12 w-12" />,
      title: 'Compromiso Total',
      description: 'Tu éxito es nuestro éxito. Trabajamos como parte de tu equipo',
      stats: 'Soporte 24/7 disponible',
      color: 'from-red-500 to-red-600'
    }
  ];

  const achievements = [
    '15+ años de experiencia',
    '500+ empresas satisfechas',
    '99% cumplimiento tributario',
    'Certificaciones internacionales',
    'Equipo multidisciplinario',
    'Tecnología de vanguardia'
  ];

  return (
    <section id="especialidades" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nuestras Especialidades
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Lo que nos diferencia en el mercado y nos convierte en la mejor opción 
            para tu empresa.
          </p>
        </div>

        {/* Specialties Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {specialties.map((specialty, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2"
            >
              <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${specialty.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {specialty.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{specialty.title}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">{specialty.description}</p>
              <div className={`inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r ${specialty.color} text-white text-sm font-semibold`}>
                {specialty.stats}
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Section */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Por qué elegirnos
              </h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Somos más que consultores, somos partners estratégicos comprometidos 
                con el crecimiento y éxito de tu empresa. Nuestra experiencia y 
                dedicación nos respaldan.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
                <h4 className="text-2xl font-bold mb-6">Nuestra Promesa</h4>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-blue-500 rounded-full p-2 mr-4 mt-1">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                    <div>
                      <h5 className="font-semibold mb-1">Transparencia Total</h5>
                      <p className="text-blue-100 text-sm">Sin sorpresas ni costos ocultos</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-blue-500 rounded-full p-2 mr-4 mt-1">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                    <div>
                      <h5 className="font-semibold mb-1">Resultados Garantizados</h5>
                      <p className="text-blue-100 text-sm">Cumplimiento del 100% de objetivos</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-blue-500 rounded-full p-2 mr-4 mt-1">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                    <div>
                      <h5 className="font-semibold mb-1">Atención Personalizada</h5>
                      <p className="text-blue-100 text-sm">Un consultor dedicado para ti</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20"></div>
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-full opacity-20"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialtiesSection;