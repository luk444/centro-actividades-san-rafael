const Promotions = () => {
  const promotions = [
    {
      id: 1,
      title: 'Preventa Temporada Alta',
      description: 'Reserva con anticipación y obtén un 20% de descuento en todas las actividades',
      discount: '20% OFF',
      validUntil: '31 de Diciembre',
      icon: '🎁'
    },
    {
      id: 2,
      title: 'Pack Familiar',
      description: 'Grupos de 4 o más personas obtienen un 15% de descuento adicional',
      discount: '15% OFF',
      validUntil: 'Todo el año',
      icon: '👨‍👩‍👧‍👦'
    },
    {
      id: 3,
      title: 'Combo Aventura',
      description: 'Reserva 2 actividades y obtén la tercera con 50% de descuento',
      discount: '50% OFF',
      validUntil: 'Promoción permanente',
      icon: '🎯'
    }
  ]

  return (
    <section id="promociones" className="py-20 bg-gradient-to-br from-primary-50 to-primary-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Promociones Especiales
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Aprovecha nuestras ofertas y vive la aventura al mejor precio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {promotions.map((promo) => (
            <div
              key={promo.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 relative"
            >
              <div className="absolute top-4 right-4 bg-primary-600 text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
                {promo.discount}
              </div>
              
              <div className="p-8">
                <div className="text-6xl mb-4 text-center">{promo.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 text-center">
                  {promo.title}
                </h3>
                <p className="text-gray-600 mb-6 text-center">
                  {promo.description}
                </p>
                
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center justify-center text-sm text-gray-500">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Válido hasta: {promo.validUntil}
                  </div>
                </div>

                <button
                  onClick={() => {
                    const element = document.getElementById('actividades')
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' })
                    }
                  }}
                  className="w-full mt-6 bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                >
                  Ver Actividades
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              ¿Tienes un grupo grande?
            </h3>
            <p className="text-gray-600 mb-6">
              Contáctanos para cotizaciones personalizadas y descuentos especiales para grupos
            </p>
            <a
              href="https://wa.me/5492601234567?text=Hola,%20quiero%20consultar%20por%20cotizaciones%20para%20grupos"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span>Consultar por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Promotions
