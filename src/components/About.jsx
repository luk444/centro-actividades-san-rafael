const About = () => {
  const stats = [
    { number: '500+', label: 'Aventureros' },
    { number: '10+', label: 'Años de Experiencia' },
    { number: '50+', label: 'Rutas Diferentes' },
    { number: '98%', label: 'Satisfacción' }
  ]

  return (
    <section id="nosotros" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Sobre Nosotros
            </h2>
            <p className="text-lg text-gray-600 mb-4">
              Somos un centro de actividades turísticas especializado en aventura y naturaleza en San Rafael, Mendoza. 
              Con más de 10 años de experiencia, ofrecemos experiencias únicas y seguras en los paisajes más impresionantes 
              de la región.
            </p>
            <p className="text-lg text-gray-600 mb-4">
              Nuestro equipo está formado por guías certificados y apasionados por la naturaleza, comprometidos con 
              brindarte la mejor experiencia mientras respetamos y protegemos el medio ambiente.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Ya sea que busques adrenalina en el rafting, tranquilidad en una caminata o desafío en el trekking, 
              tenemos la actividad perfecta para ti.
            </p>
            
            <div className="flex flex-wrap gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-1">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Nuestros Valores</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-6 h-6 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Seguridad:</strong> Priorizamos tu seguridad en todas nuestras actividades con equipamiento de primera calidad.
                  </div>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Sostenibilidad:</strong> Cuidamos el medio ambiente y promovemos el turismo responsable.
                  </div>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Experiencia:</strong> Guías expertos y locales que conocen cada rincón de San Rafael.
                  </div>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Pasatiempo:</strong> Hacemos que cada aventura sea memorable y divertida.
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
