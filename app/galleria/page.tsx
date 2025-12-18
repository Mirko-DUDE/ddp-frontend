import contentData from '@/data/content.json'

export default function GalleriaPage() {
  const { galleria } = contentData

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4 text-center">{galleria.title}</h1>
      <p className="text-center text-gray-600 mb-12">{galleria.description}</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {galleria.images.map((image, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-gray-200 h-64 flex items-center justify-center">
              <span className="text-gray-500">{image.alt}</span>
            </div>
            <div className="p-4">
              <p className="text-sm font-semibold text-gray-800">{image.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

