'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import { 
  FileText, 
  Calendar, 
  Settings, 
  Users, 
  ArrowRight, 
  BookOpen, 
  LogOut, 
  Menu, 
  X,
  UserCheck,
  Loader2
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/admin', icon: FileText },
  { name: 'Services', href: '/admin/services', icon: Settings },
  { name: 'Blog Posts', href: '/admin/blog', icon: FileText },
  { name: 'Events', href: '/admin/events', icon: Calendar },
  { name: 'Courses', href: '/admin/courses', icon: BookOpen },
  { name: 'Course Enrollments', href: '/admin/course-enrollments', icon: UserCheck },
  { name: 'Event Registrations', href: '/admin/event-registrations', icon: Users },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession()
        
        if (error) {
          console.error('Auth error:', error)
          return
        }

        if (!session) {
          // No session, redirect to login
          window.location.href = '/login'
          return
        }

        setUser(session.user)
      } catch (error) {
        console.error('Auth check failed:', error)
        window.location.href = '/login'
      } finally {
        setLoading(false)
      }
    }

    checkAuth()

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_OUT') {
          setUser(null)
          window.location.href = '/login'
        } else if (event === 'SIGNED_IN') {
          setUser(session?.user || null)
        }
      }
    )

    return () => subscription.unsubscribe()
  }, []) // Remove router from dependencies

  const signOut = async () => {
    await supabase.auth.signOut()
  }

  // Close sidebar when route changes (mobile)
  useEffect(() => {
    setSidebarOpen(false)
  }, [pathname])

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 text-brand-green animate-spin mx-auto mb-4" />
          <p className="text-slate-gray">Checking authentication...</p>
        </div>
      </div>
    )
  }

  // If no user but loading is done, show unauthorized (though they should be redirected)
  if (!user) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <X className="h-8 w-8 text-red-600" />
          </div>
          <h1 className="font-serif font-bold text-2xl text-slate-gray mb-2">Access Denied</h1>
          <p className="text-slate-gray/60 mb-6">You need to be logged in to access this page.</p>
          <button
            onClick={() => window.location.href = '/login'}
            className="bg-brand-green text-white px-6 py-3 rounded-lg font-medium hover:bg-brand-green/90 transition-colors"
          >
            Go to Login
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header - Matches your site design */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-green/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Left side: Menu button and Logo */}
            <div className="flex items-center space-x-4">
              {/* Mobile menu button */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden w-10 h-10 flex items-center justify-center text-slate-gray hover:text-brand-green transition-colors duration-300"
                aria-label="Toggle menu"
              >
                {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>

              {/* Logo */}
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-brand-green flex items-center justify-center rounded-lg">
                  <img 
                    src="/images/logo.jpg" 
                    alt="ParentingWithTumi Logo" 
                    className="w-8 h-8" 
                  />
                </div>
                <div className="hidden sm:block">
                  <h1 className="font-serif font-bold text-lg text-slate-gray">Admin Panel</h1>
                  <p className="text-xs text-slate-gray/60">Content Management System</p>
                </div>
              </div>
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <span className="hidden sm:inline text-slate-gray text-sm">
                {user?.email}
              </span>
              <button
                onClick={() => signOut()}
                className="flex items-center space-x-2 text-slate-gray hover:text-brand-green transition-colors duration-300 font-medium"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 bg-soft-white border-r border-brand-green/10 min-h-screen
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <nav className="p-6 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-brand-green text-white shadow-lg'
                      : 'text-slate-gray hover:text-brand-green hover:bg-white hover:shadow-md'
                  }`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.name}</span>
                  {isActive && <ArrowRight className="h-4 w-4 ml-auto" />}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 lg:p-8 w-full">
          {children}
        </div>
      </div>
    </div>
  )
}