import contentData from '@/data/content.json'

export default function AlboPage() {
  const { albo } = contentData

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">{albo.title}</h1>
      
      <div className="max-w-4xl mx-auto">
        <div className="space-y-6">
          {albo.winners.map((winner, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md border-l-4 border-yellow-500">
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-3xl font-bold text-gray-800">{winner.year}</h2>
                <span className="text-xl font-semibold text-gray-700">{winner.winner}</span>
              </div>
              <p className="text-gray-600">{winner.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

