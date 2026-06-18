export default function StatsCard({ title, value, icon: Icon, color = 'blue' }) {
  const iconColorMap = {
    blue: 'bg-blue-500/20 text-blue-400',
    green: 'bg-green-500/20 text-green-400',
    purple: 'bg-purple-500/20 text-purple-400',
    orange: 'bg-orange-500/20 text-orange-400',
  }

  return (
    <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 hover:border-blue-500/30 transition-all">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-400">{title}</p>
          <p className="text-3xl font-bold text-white mt-1">{value}</p>
        </div>
        {Icon && (
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconColorMap[color]}`}>
            <Icon size={24} />
          </div>
        )}
      </div>
    </div>
  )
}
