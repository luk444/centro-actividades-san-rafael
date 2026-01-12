import { useState } from 'react'
import ReservationModal from './ReservationModal'

const Activities = () => {
  const [selectedActivity, setSelectedActivity] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const activities = [
    {
      id: 1,
      title: 'Rafting',
      description: 'Navega por los rápidos del río y vive una experiencia llena de adrenalina en las aguas cristalinas de Mendoza.',
      icon: '🚣',
      features: [
        'Equipamiento profesional incluido',
        'Guías certificados',
        'Diferentes niveles de dificultad',
        'Fotografías incluidas'
      ],
      duration: '2-4 horas',
      difficulty: 'Media-Alta',
      price: '$15.000',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop'
    },
    {
      id: 2,
      title: 'Trekking',
      description: 'Desafía tus límites con rutas de trekking por montañas y valles, disfrutando de vistas panorámicas espectaculares.',
      icon: '⛰️',
      features: [
        'Rutas de montaña',
        'Equipamiento técnico',
        'Preparación física recomendada',
        'Vistas panorámicas únicas'
      ],
      duration: '4-8 horas',
      difficulty: 'Alta',
      price: '$12.000',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop'
    },
    {
      id: 3,
      title: 'Caminatas Nocturnas',
      description: 'Vive una experiencia única caminando bajo las estrellas. Descubre la naturaleza desde otra perspectiva en caminatas guiadas nocturnas.',
      icon: '🌙',
      features: [
        'Guías especializados',
        'Equipamiento de seguridad',
        'Observación de estrellas',
        'Experiencia única e inolvidable'
      ],
      duration: '2-3 horas',
      difficulty: 'Baja',
      price: '$8.000',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop'
    },
    {
      id: 4,
      title: 'Caminatas Diurnas',
      description: 'Explora senderos naturales y disfruta de la flora y fauna local en caminatas guiadas por paisajes únicos.',
      icon: '🥾',
      features: [
        'Rutas para todos los niveles',
        'Guías locales expertos',
        'Observación de flora y fauna',
        'Paradas en miradores naturales'
      ],
      duration: '3-5 horas',
      difficulty: 'Baja-Media',
      price: '$10.000',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop'
    },
    {
      id: 5,
      title: 'Escalada',
      description: 'Aprende técnicas de escalada en roca con instructores certificados. Perfecto para principiantes y avanzados.',
      icon: '🧗',
      features: [
        'Instructores certificados',
        'Equipamiento completo',
        'Diferentes niveles',
        'Seguridad garantizada'
      ],
      duration: '3-4 horas',
      difficulty: 'Media-Alta',
      price: '$18.000',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop'
    },
    {
      id: 6,
      title: 'Rappel',
      description: 'Desciende por cascadas y paredes rocosas en una experiencia llena de adrenalina y emoción.',
      icon: '🪂',
      features: [
        'Equipamiento de seguridad',
        'Guías experimentados',
        'Diferentes alturas',
        'Fotografías incluidas'
      ],
      duration: '2-3 horas',
      difficulty: 'Media',
      price: '$13.000',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop'
    }
  ]

  const handleReserve = (activityTitle) => {
    setSelectedActivity(activityTitle)
    setIsModalOpen(true)
  }

  return (
    <section id="actividades" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nuestras Actividades
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Elige tu aventura y vive experiencias inolvidables en San Rafael, Mendoza
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-64 bg-gradient-to-br from-primary-400 to-primary-600">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-8xl">{activity.icon}</span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {activity.difficulty}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {activity.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {activity.description}
                </p>
                
                <div className="mb-4 space-y-2">
                  <div className="flex items-center text-sm text-gray-500">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Duración: {activity.duration}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary-600">
                      {activity.price}
                    </span>
                    <span className="text-sm text-gray-500">por persona</span>
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {activity.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-sm text-gray-700">
                      <svg className="w-5 h-5 text-primary-600 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => handleReserve(activity.title)}
                  className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                >
                  Reservar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ReservationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        activity={selectedActivity}
      />
    </section>
  )
}

export default Activities
