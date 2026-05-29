import { createFileRoute, Link, useRouter } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/admin/upload')({
  component: UploadPage,
})

const CATEGORIES = ['Utility', 'Graphics', 'Development', 'Security', 'Media', 'Education', 'Games', 'Other']

function UploadPage() {
  const router = useRouter()
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)

    if (!selectedFile) {
      setMessage({ type: 'error', text: 'Koi file select karein' })
      return
    }

    formData.set('file', selectedFile)
    setUploading(true)
    setMessage(null)

    try {
      const adminKey = formData.get('adminKey') as string
      formData.delete('adminKey')

      const res = await fetch('/api/softwares', {
        method: 'POST',
        headers: { 'x-admin-key': adminKey },
        body: formData,
      })

      if (res.ok) {
        setMessage({ type: 'success', text: 'Software successfully upload ho gaya!' })
        form.reset()
        setSelectedFile(null)
        setTimeout(() => router.navigate({ to: '/admin' }), 1500)
      } else {
        const err = await res.json()
        setMessage({ type: 'error', text: err.error || 'Upload failed' })
      }
    } catch {
      setMessage({ type: 'error', text: 'Network error. Dobara try karein.' })
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </div>
            <span className="text-white font-bold text-xl">SoftDrop</span>
          </Link>
          <Link to="/admin" className="text-gray-400 hover:text-white text-sm transition-colors">
            ← Admin Panel
          </Link>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-white mb-8">Naya Software Upload Karein</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Admin Key */}
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4">
            <label className="block text-yellow-400 text-sm font-medium mb-2">
              🔑 Admin Key (required)
            </label>
            <input
              name="adminKey"
              type="password"
              required
              placeholder="Admin key daalen..."
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
            />
            <p className="text-yellow-600 text-xs mt-1">Yeh key ADMIN_KEY environment variable se match karni chahiye</p>
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-gray-400 text-sm mb-2">Software File *</label>
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault()
                setDragOver(false)
                const file = e.dataTransfer.files[0]
                if (file) setSelectedFile(file)
              }}
              onClick={() => document.getElementById('fileInput')?.click()}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                dragOver
                  ? 'border-blue-400 bg-blue-500/10'
                  : selectedFile
                  ? 'border-green-500/50 bg-green-500/5'
                  : 'border-gray-700 hover:border-gray-600'
              }`}
            >
              {selectedFile ? (
                <div className="text-green-400">
                  <div className="text-3xl mb-2">✅</div>
                  <p className="font-medium">{selectedFile.name}</p>
                  <p className="text-gray-500 text-sm mt-1">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                  <p className="text-gray-600 text-xs mt-2">Click karke change karein</p>
                </div>
              ) : (
                <div className="text-gray-500">
                  <div className="text-4xl mb-3">📁</div>
                  <p className="font-medium text-gray-400">File yahan drag karein ya click karein</p>
                  <p className="text-sm mt-1">Koi bhi file type (max 5GB)</p>
                </div>
              )}
              <input
                id="fileInput"
                type="file"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) setSelectedFile(file)
                }}
              />
            </div>
          </div>

          {/* Software Name */}
          <div>
            <label className="block text-gray-400 text-sm mb-2">Software ka Naam *</label>
            <input
              name="name"
              type="text"
              required
              placeholder="e.g. Video Editor Pro"
              className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-400 text-sm mb-2">Description</label>
            <textarea
              name="description"
              rows={4}
              placeholder="Software ke baare mein batayein..."
              className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
            />
          </div>

          {/* Version + Category */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Version</label>
              <input
                name="version"
                type="text"
                placeholder="1.0.0"
                defaultValue="1.0.0"
                className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">Category</label>
              <select
                name="category"
                className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {message && (
            <div
              className={`p-4 rounded-xl border ${
                message.type === 'success'
                  ? 'bg-green-500/10 border-green-500/30 text-green-400'
                  : 'bg-red-500/10 border-red-500/30 text-red-400'
              }`}
            >
              {message.text}
            </div>
          )}

          <button
            type="submit"
            disabled={uploading}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all duration-200"
          >
            {uploading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Uploading...
              </span>
            ) : (
              'Software Upload Karein'
            )}
          </button>
        </form>
      </main>
    </div>
  )
}
