'use client'

export default function StudioPage() {
  return (
    <div className="min-h-screen bg-primary p-4">
      <h1 className="text-4xl font-bold mb-8">Comic Studio</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="card"><h2>Characters</h2></div>
        <div className="card"><h2>Comic Editor</h2></div>
        <div className="card"><h2>Panel Editor</h2></div>
      </div>
    </div>
  )
}