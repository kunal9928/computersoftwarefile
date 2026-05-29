import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { getSoftwares } from '../../server/software.functions'
import type { Software } from '../../../db/schema'

export const Route = createFileRoute('/admin/')({
  loader: async () => {
    const softwares = await getSoftwares()
    return { softwares }
  },
  component: AdminPage,
})

function formatSize(bytes: number) {
  if (!bytes) return 'N/A'
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  return `${(bytes / 1024 / 1024 / 1024).toFixed(1)} GB`
}

function AdminPage() {
  const { softwares } = Route.useLoaderData()
  const [adminKey, setAdminKey] = useState('')
  const [deleting, setDeleting] = useState<number | null>(null)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [list, setList] = useState<Software[]>(softwares)

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`"${name}" ko delete karna chahte hain?`)) return
    if (!adminKey) {
      setMessage({ type: 'error', text: 'Admin key daalna zaroori hai' })
      return
    }

    setDeleting(id)
    try {
      const res = await fetch(`/api/softwares/${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-key': adminKey },
      })
      if (res.ok) {
        setList((prev) => prev.filter((s) => s.id !== id))
        setMessage({ type: 'success', text: `"${name}" delete ho gaya` })
      } else {
        const err = await res.json()
        setMessage({ type: 'error', text: err.error || 'Delete karne mein error aaya' })
      }
    } catch {
      setMessage({ type: 'error', text: 'Network error' })
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </div>
            <span className="text-white font-bold text-xl">SoftDrop</span>
          </Link>
          <span className="text-gray-400 text-sm">Admin Panel</span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-white">Software Manage Karein</h1>
          <Link
            to="/admin/upload"
            className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l4-4m0 0l4 4m-4-4v12" />
            </svg>
            Naya Software Upload
          </Link>
        </div>

        {/* Admin Key */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 mb-6">
          <label className="block text-gray-400 text-sm mb-2">Admin Key (delete ke liye)</label>
          <input
            type="password"
            value={adminKey}
            onChange={(e) => setAdminKey(e.target.value)}
            placeholder="Admin key daalen..."
            className="w-full max-w-sm bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {message && (
          <div
            className={`mb-6 p-4 rounded-xl border ${
              message.type === 'success'
                ? 'bg-green-500/10 border-green-500/30 text-green-400'
                : 'bg-red-500/10 border-red-500/30 text-red-400'
            }`}
          >
            {message.text}
          </div>
        )}

        {list.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <div className="text-5xl mb-4">📦</div>
            <p>Abhi koi software nahi hai. Pehla software upload karein!</p>
          </div>
        ) : (
          <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800 text-gray-500 text-sm">
                  <th className="text-left px-4 py-3">Naam</th>
                  <th className="text-left px-4 py-3 hidden sm:table-cell">Category</th>
                  <th className="text-left px-4 py-3 hidden md:table-cell">Size</th>
                  <th className="text-right px-4 py-3 hidden md:table-cell">Downloads</th>
                  <th className="text-right px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {list.map((s) => (
                  <tr key={s.id} className="border-b border-gray-800 last:border-0 hover:bg-gray-800/50">
                    <td className="px-4 py-3">
                      <div className="text-white font-medium">{s.name}</div>
                      <div className="text-gray-500 text-xs">v{s.version}</div>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell text-gray-400 text-sm">{s.category}</td>
                    <td className="px-4 py-3 hidden md:table-cell text-gray-400 text-sm">{formatSize(s.fileSize)}</td>
                    <td className="px-4 py-3 hidden md:table-cell text-gray-400 text-sm text-right">{s.downloadCount}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => handleDelete(s.id, s.name)}
                        disabled={deleting === s.id}
                        className="text-red-400 hover:text-red-300 text-sm disabled:opacity-50 transition-colors"
                      >
                        {deleting === s.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  )
}
