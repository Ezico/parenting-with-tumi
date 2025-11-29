// app/admin/login/page.tsx
'use client'
import { useState, useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, ArrowRight, Lock, Mail } from 'lucide-react'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const { signIn, user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user) {
  window.location.href = '/admin'
}
  }, [user])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const { error } = await signIn(email, password)
    
    if (error) {
      alert(error.message)
    }
    
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-white">
    

      {/* Login Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center px-4 py-8 bg-white overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-brand-green rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-brand-gold rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 w-full max-w-md">
          {/* Login Card */}
          <div className="bg-white border-2 border-brand-green/20 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform-gpu">
            {/* Card Header */}
            <div className="p-8 text-center border-b border-brand-green/10 bg-gradient-to-br from-brand-green/5 to-transparent">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-green/10 rounded-2xl mb-6 transition-all duration-300 hover:bg-brand-green/20 hover:scale-110 hover:rotate-3">
                <Lock className="h-10 w-10 text-brand-green" />
              </div>
              <h1 className="font-serif font-bold text-3xl text-slate-gray mb-3">
                Admin Access
              </h1>
              <div className="w-16 h-1 bg-brand-green rounded-full mx-auto mb-4"></div>
              <p className="text-slate-gray/80 text-lg leading-relaxed">
                Welcome back to your content hub
              </p>
            </div>

            {/* Login Form */}
            <form className="p-8 space-y-6" onSubmit={handleSubmit}>
              {/* Email Field */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-medium text-slate-gray">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-brand-green/60" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="block w-full pl-10 pr-4 py-4 border-2 border-brand-green/20 rounded-xl placeholder-slate-gray/40 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-medium text-slate-gray">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-brand-green/60" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    className="block w-full pl-10 pr-12 py-4 border-2 border-brand-green/20 rounded-xl placeholder-slate-gray/40 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20 transition-all duration-300 bg-white/50 backdrop-blur-sm"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-gray/60 hover:text-brand-green transition-colors duration-300"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full bg-[#568203] hover:bg-[#568203]/90 text-white py-4 px-6 font-bold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl transform-gpu border-2 border-[#568203]/20 hover:border-[#568203]/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                <div className="flex items-center justify-center space-x-3">
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Signing In...</span>
                    </>
                  ) : (
                    <>
                      <span>Access Dashboard</span>
                      <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </div>
              </button>
            </form>

            {/* Footer Note */}
            <div className="px-8 py-6 bg-soft-white/50 border-t border-brand-green/10 rounded-b-2xl">
              <p className="text-center text-sm text-slate-gray/60">
                Secure admin access for content management
              </p>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="mt-8 text-center">
            <div className="flex justify-center space-x-2 opacity-40">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 bg-brand-green rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.1}s` }}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </section>

    
    </div>
  )
}