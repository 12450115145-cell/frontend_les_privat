'use client'

import { useEffect, useState } from 'react'
import { apiGet } from '@/lib/api-client'
import StatsCard from '@/ui/stats-card'
import { GraduationCap, Users, BookOpen, Calendar } from 'lucide-react'

function formatRupiah(num) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num)
}

function formatDate(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function DashboardHome() {
  const [stats, setStats] = useState({ siswa: 0, guru: 0, mapel: 0, jadwal: 0 })
  const [jadwalData, setJadwalData] = useState([])

  useEffect(() => {
    async function load() {
      try {
        const [s, g, m, j] = await Promise.all([
          apiGet('/api/siswa').catch(() => ({ data: [] })),
          apiGet('/api/guru').catch(() => ({ data: [] })),
          apiGet('/api/mapel').catch(() => ({ data: [] })),
          apiGet('/api/jadwal').catch(() => ({ data: [] })),
        ])
        setStats({
          siswa: Array.isArray(s?.data) ? s.data.length : 0,
          guru: Array.isArray(g?.data) ? g.data.length : 0,
          mapel: Array.isArray(m?.data) ? m.data.length : 0,
          jadwal: Array.isArray(j?.data) ? j.data.length : 0,
        })
        setJadwalData(Array.isArray(j?.data) ? j.data : [])
      } catch {}
    }
    load()
  }, [])

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 mt-1">Selamat datang di sistem manajemen Les Privat</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total Siswa" value={stats.siswa} icon={GraduationCap} color="blue" />
        <StatsCard title="Total Guru" value={stats.guru} icon={Users} color="green" />
        <StatsCard title="Mata Pelajaran" value={stats.mapel} icon={BookOpen} color="purple" />
        <StatsCard title="Jadwal Les" value={stats.jadwal} icon={Calendar} color="orange" />
      </div>

      <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-800">
          <h2 className="text-lg font-semibold text-white">Jadwal Les Terbaru</h2>
        </div>
        {jadwalData.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-gray-500">
            <Calendar size={40} className="mb-3" />
            <p className="text-sm">Belum ada data jadwal</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Hari</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Tanggal</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Siswa</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Guru</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Mapel</th>
                  <th className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Biaya</th>
                </tr>
              </thead>
              <tbody>
                {jadwalData.map((item) => (
                  <tr key={item.id_jadwal} className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors">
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
