import contentData from '@/data/content.json'

export default function TorneoPage() {
  const { torneo } = contentData

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">{torneo.title}</h1>
      
      <div className="max-w-4xl mx-auto space-y-8">
        {torneo.sections.map((section, index) => (
          <div key={index} className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              {section.heading}
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {section.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

