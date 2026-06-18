import RegisterForm from '@/ui/register-form'

export const metadata = {
  title: 'Register - Les Privat',
  description: 'Daftar akun baru untuk manajemen les privat',
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">
      <div className="w-full max-w-md">
        {/* Brand */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white">Les Privat</h1>
          <p className="text-gray-400 mt-1">Manajemen Bimbingan Belajar</p>
        </div>

        {/* Register Card */}
        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-8">
          <h2 className="text-xl font-semibold text-white mb-6">
            Daftar Akun Baru
          </h2>
          <RegisterForm />
        </div>
      </div>
    </div>
  )
}
