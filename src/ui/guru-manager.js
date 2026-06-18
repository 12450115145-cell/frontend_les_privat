'use client'

import { useEffect, useState } from 'react'
import { apiGet, apiPost, apiPut, apiDelete } from '@/lib/api-client'
import Modal from '@/ui/modal'
import { Users, Plus, Pencil, Trash2 } from 'lucide-react'

export default function GuruManager() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [nama, setNama] = useState('')
  const [alamat, setAlamat] = useState('')

  async function loadData() {
    try {
      const res = await apiGet('/api/guru')
      setData(Array.isArray(res?.data) ? res.data : [])
    } catch { setData([]) }
    finally { setLoading(false) }
  }

  useEffect(() => { loadData() }, [])

  function openAdd() {
    setEditing(null); setNama(''); setAlamat('')
    setModalOpen(true)
  }

  function openEdit(item) {
    setEditing(item); setNama(item.nama_guru || ''); setAlamat(item.alamat || '')
    setModalOpen(true)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const payload = { nama_guru: nama, alamat }
    if (editing) { await apiPut(`/api/guru/${editing.id_guru}`, payload) }
    else { await apiPost('/api/guru', payload) }
    setModalOpen(false); loadData()
  }

  async function handleDelete(item) {
    if (!confirm(`Hapus guru "${item.nama_guru}"?`)) return
    await apiDelete(`/api/guru/${item.id_guru}`)
    loadData()
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
            <Users size={20} className="text-green-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Data Guru</h1>
            <p className="text-gray-400 text-sm">{data.length} guru terdaftar</p>
          </div>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
          <Plus size={16} /> Tambah Guru
        </button>
      </div>

      <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-500">Memuat data...</div>
        ) : data.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-gray-500">
            <Users size={40} className="mb-3" />
            <p className="text-sm">Belum ada data guru</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">ID</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Nama</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Alamat</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item) => (
                  <tr key={item.id_guru} className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors">
                    <td className="px-4 py-3 text-sm text-gray-300">{item.id_guru}</td>
                    <td className="px-4 py-3 text-sm font-medium text-white">{item.nama_guru}</td>
                    <td className="px-4 py-3 text-sm text-gray-300">{item.alamat || '-'}</td>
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

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Guru' : 'Tambah Guru'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Nama Guru</label>
            <input type="text" value={nama} onChange={(e) => setNama(e.target.value)} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="Nama lengkap" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Alamat</label>
            <textarea value={alamat} onChange={(e) => setAlamat(e.target.value)} className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" rows="3" placeholder="Alamat lengkap" />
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
