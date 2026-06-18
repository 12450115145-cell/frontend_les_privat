'use client'

import { useEffect, useState } from 'react'
import { apiGet, apiPost, apiPut, apiDelete } from '@/lib/api-client'
import Modal from '@/ui/modal'
import { BookOpen, Plus, Pencil, Trash2 } from 'lucide-react'

function formatRupiah(num) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num)
}

export default function MapelManager() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [namaMapel, setNamaMapel] = useState('')
  const [biaya, setBiaya] = useState('')

  async function loadData() {
    try {
      const res = await apiGet('/api/mapel')
      setData(Array.isArray(res?.data) ? res.data : [])
    } catch { setData([]) }
    finally { setLoading(false) }
  }

  useEffect(() => { loadData() }, [])

  function openAdd() {
    setEditing(null); setNamaMapel(''); setBiaya('')
    setModalOpen(true)
  }

  function openEdit(item) {
    setEditing(item); setNamaMapel(item.nama_mapel || ''); setBiaya(String(item.biaya ?? ''))
    setModalOpen(true)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const payload = { nama_mapel: namaMapel, biaya: Number(biaya) }
    if (editing) { await apiPut(`/api/mapel/${editing.id_mapel}`, payload) }
    else { await apiPost('/api/mapel', payload) }
    setModalOpen(false); loadData()
  }

  async function handleDelete(item) {
    if (!confirm(`Hapus mapel "${item.nama_mapel}"?`)) return
    await apiDelete(`/api/mapel/${item.id_mapel}`)
    loadData()
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
            <BookOpen size={20} className="text-purple-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Mata Pelajaran</h1>
            <p className="text-gray-400 text-sm">{data.length} mapel terdaftar</p>
          </div>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
          <Plus size={16} /> Tambah Mapel
        </button>
      </div>

      <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-500">Memuat data...</div>
        ) : data.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-gray-500">
            <BookOpen size={40} className="mb-3" />
            <p className="text-sm">Belum ada data mata pelajaran</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">ID</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Nama Mapel</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Biaya</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item) => (
                  <tr key={item.id_mapel} className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors">
                    <td className="px-4 py-3 text-sm text-gray-300">{item.id_mapel}</td>
                    <td className="px-4 py-3 text-sm font-medium text-white">{item.nama_mapel}</td>
                    <td className="px-4 py-3 text-sm text-blue-400">{formatRupiah(item.biaya)}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => openEdit(item)} className="p-2 rounded-lg hover:bg-blue-500/10 text-blue-400 transition-colors" title="Edit"><Pencil size={15} /></button>
                        <button onClick={() => handleDelete(item)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-400 transition-colors" title="Hapus"><Trash2 size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Mapel' : 'Tambah Mapel'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Nama Mata Pelajaran</label>
            <input type="text" value={namaMapel} onChange={(e) => setNamaMapel(e.target.value)} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="Contoh: Matematika" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Biaya (Rp)</label>
            <input type="number" value={biaya} onChange={(e) => setBiaya(e.target.value)} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="50000" min="0" required />
          </div>
          <div className="flex gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="flex-1 px-4 py-2.5 border border-gray-700 rounded-lg text-sm font-medium text-gray-300 hover:bg-gray-800 transition-colors">Batal</button>
            <button type="submit" className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">{editing ? 'Simpan' : 'Tambah'}</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
