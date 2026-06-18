import Sidebar from '@/ui/sidebar'

export const metadata = {
  title: 'Dashboard - Les Privat',
}

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-950">
      <Sidebar />
      <div className="lg:pl-64">
        <div className="pt-14 lg:pt-0">
          <main className="p-4 lg:p-8 max-w-7xl mx-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}