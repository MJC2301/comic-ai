'use client'

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-primary p-4">
      <h1 className="text-4xl font-bold mb-8">Gallery</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {[1,2,3].map((i) => (
          <div key={i} className="card h-40 flex items-center justify-center">Comic {i}</div>
        ))}
      </div>
    </div>
  )
}