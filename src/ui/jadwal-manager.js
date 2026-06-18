'use client'

import { useEffect, useState } from 'react'
import { apiGet, apiPost, apiPut, apiDelete } from '@/lib/api-client'
import Modal from '@/ui/modal'
import { Calendar, Plus, Pencil, Trash2 } from 'lucide-react'

function formatRupiah(num) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num)
}

function formatDate(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function JadwalManager() {
  const [data, setData] = useState([])
  const [siswaList, setSiswaList] = useState([])
  const [guruList, setGuruList] = useState([])
  const [mapelList, setMapelList] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [idSiswa, setIdSiswa] = useState('')
  const [idGuru, setIdGuru] = useState('')
  const [idMapel, setIdMapel] = useState('')

  async function loadData() {
    try {
      const res = await apiGet('/api/jadwal')
      setData(Array.isArray(res?.data) ? res.data : [])
    } catch { setData([]) }
    finally { setLoading(false) }
  }

  async function loadDropdowns() {
    try {
      const [s, g, m] = await Promise.all([
        apiGet('/api/siswa').catch(() => ({ data: [] })),
        apiGet('/api/guru').catch(() => ({ data: [] })),
        apiGet('/api/mapel').catch(() => ({ data: [] })),
      ])
      setSiswaList(Array.isArray(s?.data) ? s.data : [])
      setGuruList(Array.isArray(g?.data) ? g.data : [])
      setMapelList(Array.isArray(m?.data) ? m.data : [])
    } catch {}
  }

  useEffect(() => { loadData() }, [])

  function openAdd() {
    setEditing(null)
    setIdSiswa('')
    setIdGuru('')
    setIdMapel('')
    loadDropdowns()
    setModalOpen(true)
  }

  function openEdit(item) {
    setEditing(item)
    setIdSiswa(String(item.id_siswa))
    setIdGuru(String(item.id_guru))
    setIdMapel(String(item.id_mapel))
    loadDropdowns()
    setModalOpen(true)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!idSiswa || !idGuru || !idMapel) return
    const payload = { id_siswa: Number(idSiswa), id_guru: Number(idGuru), id_mapel: Number(idMapel) }
    if (editing) {
      await apiPut(`/api/jadwal/${editing.id_jadwal}`, payload)
    } else {
      await apiPost('/api/jadwal', payload)
    }
    setModalOpen(false)
    loadData()
  }

  async function handleDelete(item) {
    const label = item.siswa?.nama_siswa || `Jadwal #${item.id_jadwal}`
    if (!confirm(`Hapus jadwal "${label}"?`)) return
    await apiDelete(`/api/jadwal/${item.id_jadwal}`)
    loadData()
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
            <Calendar size={20} className="text-blue-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Jadwal Les</h1>
            <p className="text-gray-400 text-sm">{data.length} jadwal terdaftar</p>
          </div>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
          <Plus size={16} /> Tambah Jadwal
        </button>
      </div>

      <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-500">Memuat data...</div>
        ) : data.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-gray-500">
            <Calendar size={40} className="mb-3" />
            <p className="text-sm">Belum ada data jadwal</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">ID</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Hari</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Tanggal</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Siswa</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Guru</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Mapel</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Biaya</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item) => (
                  <tr key={item.id_jadwal} className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors">
                    <td className="px-4 py-3 text-sm text-gray-300">{item.id_jadwal}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/20 text-blue-400">
                        {item.hari || '-'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-300">{formatDate(item.tanggal)}</td>
                    <td className="px-4 py-3 text-sm font-medium text-white">{item.siswa?.nama_siswa || '-'}</td>
                    <td className="px-4 py-3 text-sm text-gray-300">{item.guru?.nama_guru || '-'}</td>
                    <td className="px-4 py-3 text-sm text-gray-300">{item.mapel?.nama_mapel || '-'}</td>
                    <td className="px-4 py-3 text-sm text-blue-400">{item.mapel?.biaya != null ? formatRupiah(item.mapel.biaya) : '-'}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => openEdit(item)} className="p-2 rounded-lg hover:bg-blue-500/10 text-blue-400 transition-colors" title="Edit">
                          <Pencil size={15} />
                        </button>
                        <button onClick={() => handleDelete(item)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-400 transition-colors" title="Hapus">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Jadwal' : 'Tambah Jadwal'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Siswa</label>
            <select value={idSiswa} onChange={(e) => setIdSiswa(e.target.value)} className="w-full px-4 py-2.5 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-gray-800 text-white" required>
              <option value="">-- Pilih Siswa --</option>
              {siswaList.map((s) => (
                <option key={s.id_siswa} value={s.id_siswa}>{s.nama_siswa}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Guru</label>
            <select value={idGuru} onChange={(e) => setIdGuru(e.target.value)} className="w-full px-4 py-2.5 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-gray-800 text-white" required>
              <option value="">-- Pilih Guru --</option>
              {guruList.map((g) => (
                <option key={g.id_guru} value={g.id_guru}>{g.nama_guru}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Mata Pelajaran</label>
            <select value={idMapel} onChange={(e) => setIdMapel(e.target.value)} className="w-full px-4 py-2.5 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-gray-800 text-white" required>
              <option value="">-- Pilih Mapel --</option>
              {mapelList.map((m) => (
                <option key={m.id_mapel} value={m.id_mapel}>{m.nama_mapel} — {formatRupiah(m.biaya)}</option>
              ))}
            </select>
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
