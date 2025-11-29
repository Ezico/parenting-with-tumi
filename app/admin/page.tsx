'use client'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { FileText, Calendar, Settings, Users, ArrowRight, BookOpen, UserCheck } from 'lucide-react'

// Skeleton Loader Components
const StatsCardSkeleton = () => (
  <div className="group p-6 bg-white border-2 border-brand-green/20 rounded-2xl shadow-lg animate-pulse">
    <div className="inline-flex p-3 rounded-xl bg-gray-200 mb-4">
      <div className="h-6 w-6 bg-gray-300 rounded"></div>
    </div>
    <div className="h-6 w-24 bg-gray-200 rounded mb-2"></div>
    <div className="h-8 w-12 bg-gray-200 rounded mb-4"></div>
    <div className="h-4 w-16 bg-gray-200 rounded"></div>
  </div>
)

const RecentActivitySkeleton = () => (
  <div className="space-y-4">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="flex items-center justify-between p-4 bg-gray-100 rounded-xl animate-pulse">
        <div className="space-y-2">
          <div className="h-4 w-48 bg-gray-300 rounded"></div>
          <div className="h-3 w-24 bg-gray-200 rounded"></div>
        </div>
        <div className="h-6 w-16 bg-gray-300 rounded-full"></div>
      </div>
    ))}
  </div>
)

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    services: 0,
    blogPosts: 0,
    events: 0,
    courses: 0,
    courseEnrollments: 0,
    eventRegistrations: 0,
  })
  const [recentActivity, setRecentActivity] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch all counts and recent activities
      const [
        servicesRes, 
        blogRes, 
        eventsRes, 
        coursesRes, 
        courseEnrollmentsRes,
        eventRegistrationsRes,
        recentCourseEnrollmentsRes,
        recentEventRegistrationsRes
      ] = await Promise.all([
        // Count queries
        supabase.from('services').select('*', { count: 'exact' }),
        supabase.from('blog_posts').select('*', { count: 'exact' }),
        supabase.from('events').select('*', { count: 'exact' }),
        supabase.from('courses').select('*', { count: 'exact' }),
        supabase.from('course_enrollments').select('*', { count: 'exact' }),
        supabase.from('event_registrations').select('*', { count: 'exact' }),
        
        // Recent activities
        supabase.from('course_enrollments')
          .select('*, courses(title)')
          .order('created_at', { ascending: false })
          .limit(5),
        supabase.from('event_registrations')
          .select('*, events(title)')
          .order('created_at', { ascending: false })
          .limit(5),
      ])

      // Set stats
      setStats({
        services: servicesRes.count || 0,
        blogPosts: blogRes.count || 0,
        events: eventsRes.count || 0,
        courses: coursesRes.count || 0,
        courseEnrollments: courseEnrollmentsRes.count || 0,
        eventRegistrations: eventRegistrationsRes.count || 0,
      })

      // Combine and sort recent activities
      const recentEnrollments = recentCourseEnrollmentsRes.data?.map(enrollment => ({
        ...enrollment,
        type: 'course_enrollment',
        displayTitle: `${enrollment.first_name} ${enrollment.last_name} - ${enrollment.courses?.title || 'Course'}`,
        date: enrollment.created_at
      })) || []

      const recentRegistrations = recentEventRegistrationsRes.data?.map(registration => ({
        ...registration,
        type: 'event_registration',
        displayTitle: `${registration.first_name} ${registration.last_name} - ${registration.events?.title || 'Event'}`,
        date: registration.created_at
      })) || []

      // Combine and sort by date (newest first)
      const allActivities = [...recentEnrollments, ...recentRegistrations]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5) // Get top 5 most recent

      setRecentActivity(allActivities)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const cards = [
    {
      title: 'Services',
      count: stats.services,
      icon: Settings,
      href: '/admin/services',
      color: 'bg-brand-green/10 text-brand-green border-brand-green/20',
    },
    {
      title: 'Blog Posts',
      count: stats.blogPosts,
      icon: FileText,
      href: '/admin/blog',
      color: 'bg-brand-gold/10 text-brand-gold border-brand-gold/20',
    },
    {
      title: 'Events',
      count: stats.events,
      icon: Calendar,
      href: '/admin/events',
      color: 'bg-brand-green/15 text-brand-green border-brand-green/25',
    },
    {
      title: 'Courses',
      count: stats.courses,
      icon: BookOpen,
      href: '/admin/courses',
      color: 'bg-brand-gold/15 text-brand-gold border-brand-gold/25',
    },
    {
      title: 'Course Enrollments',
      count: stats.courseEnrollments,
      icon: UserCheck,
      href: '/admin/course-enrollments',
      color: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    },
    {
      title: 'Event Registrations',
      count: stats.eventRegistrations,
      icon: Users,
      href: '/admin/event-registrations',
      color: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
    },
  ]

  const getActivityTypeLabel = (type: string) => {
    switch (type) {
      case 'course_enrollment':
        return { label: 'Course Enrollment', color: 'bg-blue-500/20 text-blue-500' }
      case 'event_registration':
        return { label: 'Event Registration', color: 'bg-purple-500/20 text-purple-500' }
      default:
        return { label: 'Activity', color: 'bg-gray-500/20 text-gray-500' }
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="text-center md:text-left">
        <h1 className="font-serif font-bold text-3xl md:text-4xl text-slate-gray mb-4">
          Dashboard
        </h1>
        <div className="w-20 h-1 bg-brand-green rounded-full mx-auto md:mx-0"></div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <>
            <StatsCardSkeleton />
            <StatsCardSkeleton />
            <StatsCardSkeleton />
            <StatsCardSkeleton />
            <StatsCardSkeleton />
            <StatsCardSkeleton />
          </>
        ) : (
          cards.map((card) => {
            const Icon = card.icon
            return (
              <Link
                key={card.title}
                href={card.href}
                className="group p-6 bg-white border-2 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 transform-gpu cursor-pointer"
              >
                <div className={`inline-flex p-3 rounded-xl ${card.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif font-bold text-xl text-slate-gray mb-2">
                  {card.title}
                </h3>
                <p className="text-3xl font-bold text-slate-gray mb-4">
                  {card.count}
                </p>
                <div className="flex items-center text-slate-gray/60 group-hover:text-brand-green transition-colors duration-300">
                  <span className="text-sm font-medium">Manage</span>
                  <ArrowRight className="h-4 w-4 ml-2" />
                </div>
              </Link>
            )
          })
        )}
      </div>

      {/* Recent Activity */}
      <div className="bg-white border-2 border-brand-green/20 rounded-2xl shadow-lg p-6">
        <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
          Recent Activity
        </h2>
        {loading ? (
          <RecentActivitySkeleton />
        ) : (
          <div className="space-y-4">
            {recentActivity.map((activity) => {
              const typeInfo = getActivityTypeLabel(activity.type)
              return (
                <div
                  key={`${activity.type}-${activity.id}`}
                  className="flex items-center justify-between p-4 bg-soft-white rounded-xl hover:bg-brand-green/5 transition-colors duration-300"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-gray mb-1">
                      {activity.displayTitle}
                    </h3>
                    <p className="text-sm text-slate-gray/60">
                      {activity.email} • {formatDate(activity.date)}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${typeInfo.color}`}
                  >
                    {typeInfo.label}
                  </span>
                </div>
              )
            })}
            {recentActivity.length === 0 && (
              <p className="text-center text-slate-gray/60 py-8">
                No recent activity yet.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}