'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { ArrowLeft, BookOpen, Mail, Phone, Clock, User, Search, Download, Calendar } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface CourseEnrollment {
  id: string
  first_name: string
  last_name: string
  email: string
  phone: string
  course_id: string
  course_title: string
  course_description: string
  course_duration: string
  course_format: string
  course_price: number
  course_original_price: number | null
  course_slug: string
  payment_method: string
  special_requirements: string
  status: string
  created_at: string
  // No courses relation since we're storing data directly
}

export default function CourseEnrollmentsPage() {
  const [enrollments, setEnrollments] = useState<CourseEnrollment[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [paymentFilter, setPaymentFilter] = useState('all')
  const supabase = createClient()

  useEffect(() => {
    fetchEnrollments()
  }, [])

  const fetchEnrollments = async () => {
    try {
      console.log('Fetching enrollments...')
      
     
        const { data, error } = await supabase
        .from('course_enrollments')
        .select(`
          *
        `)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error fetching enrollments:', error)
        throw error
      }

      console.log('Enrollments data:', data)
      setEnrollments(data || [])
    } catch (error) {
      console.error('Error fetching enrollments:', error)
    } finally {
      setLoading(false)
    }
  }

//   console.log(enrollments)
  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('course_enrollments')
        .update({ status: newStatus })
        .eq('id', id)

      if (error) throw error

      // Update local state
      setEnrollments(prev =>
        prev.map(enrollment =>
          enrollment.id === id ? { ...enrollment, status: newStatus } : enrollment
        )
      )
    } catch (error) {
      console.error('Error updating status:', error)
    }
  }

  const filteredEnrollments = enrollments.filter(enrollment => {
    const matchesSearch = 
      enrollment.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enrollment.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enrollment.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enrollment.course_title?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === 'all' || enrollment.status === statusFilter
    const matchesPayment = paymentFilter === 'all' || enrollment.payment_method === paymentFilter

    return matchesSearch && matchesStatus && matchesPayment
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-500/20 text-green-700 border-green-500/30'
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30'
      case 'cancelled':
        return 'bg-red-500/20 text-red-700 border-red-500/30'
      default:
        return 'bg-gray-500/20 text-gray-700 border-gray-500/30'
    }
  }

  const getPaymentMethodLabel = (method: string) => {
    switch (method) {
      case 'full':
        return 'Pay in Full'
      case 'installments':
        return 'Monthly Installments'
      case 'card':
        return 'Credit/Debit Card'
      case 'paypal':
        return 'PayPal'
      default:
        return method
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP'
    }).format(price)
  }

  const exportToCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'Course', 'Duration', 'Format', 'Price', 'Payment Method', 'Status', 'Enrolled At']
    const csvData = filteredEnrollments.map(enrollment => [
      `${enrollment.first_name} ${enrollment.last_name}`,
      enrollment.email,
      enrollment.phone,
      enrollment.course_title,
      enrollment.course_duration,
      enrollment.course_format,
      formatPrice(enrollment.course_price),
      getPaymentMethodLabel(enrollment.payment_method),
      enrollment.status,
      formatDate(enrollment.created_at)
    ])

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `course-enrollments-${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-8 w-48 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 w-32 bg-gray-200 rounded animate-pulse"></div>
          </div>
        </div>
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="p-6 bg-white border rounded-lg animate-pulse">
              <div className="h-6 w-64 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 w-48 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="flex items-center gap-2 text-slate-gray hover:text-brand-green transition-colors">
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <h1 className="font-serif font-bold text-3xl text-slate-gray">Course Enrollments</h1>
          </div>
          <p className="text-slate-gray/60">
            Manage and view all course enrollments ({filteredEnrollments.length} total)
          </p>
        </div>
        <Button onClick={exportToCSV} className="bg-brand-green hover:bg-brand-green/90">
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4 bg-white border-2 border-brand-green/20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-gray/40 h-4 w-4" />
            <Input
              placeholder="Search by name, email, or course..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 border-brand-green/30 focus:border-brand-green"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-brand-green/30 rounded-lg focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select
            value={paymentFilter}
            onChange={(e) => setPaymentFilter(e.target.value)}
            className="px-3 py-2 border border-brand-green/30 rounded-lg focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none"
          >
            <option value="all">All Payment Methods</option>
            <option value="full">Pay in Full</option>
            <option value="installments">Monthly Installments</option>
            <option value="card">Credit/Debit Card</option>
            <option value="paypal">PayPal</option>
          </select>
        </div>
      </Card>

      {/* Enrollments List */}
      <div className="space-y-4">
        {filteredEnrollments.length === 0 ? (
          <Card className="p-8 text-center bg-white border-2 border-brand-green/20">
            <BookOpen className="h-12 w-12 text-slate-gray/40 mx-auto mb-4" />
            <h3 className="font-serif font-bold text-xl text-slate-gray mb-2">No Enrollments Found</h3>
            <p className="text-slate-gray/60">
              {searchTerm || statusFilter !== 'all' || paymentFilter !== 'all'
                ? 'Try adjusting your search or filters'
                : 'No course enrollments yet'
              }
            </p>
          </Card>
        ) : (
          filteredEnrollments.map((enrollment) => (
            <Card key={enrollment.id} className="p-6 bg-white border-2 border-brand-green/20 hover:shadow-lg transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                {/* Enrollment Info */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-serif font-bold text-xl text-slate-gray flex items-center gap-2">
                        <User className="h-5 w-5 text-brand-green" />
                        {enrollment.first_name} {enrollment.last_name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-gray/60">
                        <div className="flex items-center gap-1">
                          <Mail className="h-4 w-4" />
                          {enrollment.email}
                        </div>
                        <div className="flex items-center gap-1">
                          <Phone className="h-4 w-4" />
                          {enrollment.phone}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge className={getStatusColor(enrollment.status)}>
                        {enrollment.status}
                      </Badge>
                      <Badge variant="outline" className="border-blue-500/30 text-blue-600">
                        {getPaymentMethodLabel(enrollment.payment_method)}
                      </Badge>
                    </div>
                  </div>

                  {/* Course Details */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-brand-green" />
                      <span className="font-medium">Course:</span>
                      <span>{enrollment.course_title}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-brand-green" />
                      <span className="font-medium">Duration:</span>
                      <span>{enrollment.course_duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-brand-green" />
                      <span className="font-medium">Format:</span>
                      <span>{enrollment.course_format}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Price:</span>
                      <span className="font-bold text-brand-green">
                        {formatPrice(enrollment.course_price)}
                      </span>
                      {enrollment.course_original_price && (
                        <span className="text-slate-gray/60 line-through text-sm">
                          {formatPrice(enrollment.course_original_price)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Special Requirements */}
                  {enrollment.special_requirements && (
                    <div className="bg-soft-white p-3 rounded-lg">
                      <p className="text-sm text-slate-gray/80">
                        <span className="font-medium">Special Requirements:</span>{' '}
                        {enrollment.special_requirements}
                      </p>
                    </div>
                  )}

                  <p className="text-xs text-slate-gray/40">
                    Enrolled on {formatDate(enrollment.created_at)}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 lg:w-48">
                  <select
                    value={enrollment.status}
                    onChange={(e) => updateStatus(enrollment.id, e.target.value)}
                    className="w-full px-3 py-2 border border-brand-green/30 rounded-lg focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none text-sm"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-brand-green text-brand-green hover:bg-brand-green hover:text-white"
                    onClick={() => window.open(`mailto:${enrollment.email}`, '_blank')}
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Email
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}