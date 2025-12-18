import contentData from '@/data/content.json'

export default function Home() {
  const { homepage } = contentData

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-r from-blue-900 to-purple-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">{homepage.title}</h1>
          <p className="text-2xl mb-8">{homepage.subtitle}</p>
          <p className="text-lg max-w-2xl mx-auto">{homepage.description}</p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-4">Storia</h2>
              <p className="text-gray-700">
                Scopri la storia e le origini del DDP, il torneo più prestigioso.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-4">Torneo</h2>
              <p className="text-gray-700">
                Impara come funziona il torneo e le sue regole.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-4">Partecipa</h2>
              <p className="text-gray-700">
                Iscriviti al prossimo torneo e fai parte della storia.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

