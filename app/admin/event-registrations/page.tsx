'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { ArrowLeft, Calendar, Mail, Phone, MapPin, Clock, User, Search, Filter, Download } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface EventRegistration {
  id: string
  first_name: string
  last_name: string
  email: string
  phone: string
  event_id: string
  event_title: string
  event_date: string
  event_location: string
  event_type: string
  event_price: number
  special_requirements: string
  status: string
  created_at: string
  events: {
    title: string
    event_date: string
    location: string
    event_type: string
  } | null
}

export default function EventRegistrationsPage() {
  const [registrations, setRegistrations] = useState<EventRegistration[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const supabase = createClient()

  useEffect(() => {
    fetchRegistrations()
  }, [])

  const fetchRegistrations = async () => {
    try {
      const { data, error } = await supabase
        .from('event_registrations')
        .select(`
          *,
          events (
            title,
            event_date,
            location,
            event_type
          )
        `)
        .order('created_at', { ascending: false })

      if (error) throw error
      setRegistrations(data || [])
    } catch (error) {
      console.error('Error fetching registrations:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('event_registrations')
        .update({ status: newStatus })
        .eq('id', id)

      if (error) throw error

      // Update local state
      setRegistrations(prev =>
        prev.map(reg =>
          reg.id === id ? { ...reg, status: newStatus } : reg
        )
      )
    } catch (error) {
      console.error('Error updating status:', error)
    }
  }

  const filteredRegistrations = registrations.filter(registration => {
    const matchesSearch = 
      registration.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      registration.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      registration.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      registration.event_title?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === 'all' || registration.status === statusFilter

    return matchesSearch && matchesStatus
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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const exportToCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'Event', 'Event Date', 'Location', 'Status', 'Registered At']
    const csvData = filteredRegistrations.map(reg => [
      `${reg.first_name} ${reg.last_name}`,
      reg.email,
      reg.phone,
      reg.event_title,
      formatDate(reg.event_date),
      reg.event_location,
      reg.status,
      formatDate(reg.created_at)
    ])

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `event-registrations-${new Date().toISOString().split('T')[0]}.csv`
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
            <h1 className="font-serif font-bold text-3xl text-slate-gray">Event Registrations</h1>
          </div>
          <p className="text-slate-gray/60">
            Manage and view all event registrations ({filteredRegistrations.length} total)
          </p>
        </div>
        <Button onClick={exportToCSV} className="bg-brand-green hover:bg-brand-green/90">
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4 bg-white border-2 border-brand-green/20">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-gray/40 h-4 w-4" />
            <Input
              placeholder="Search by name, email, or event..."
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
        </div>
      </Card>

      {/* Registrations List */}
      <div className="space-y-4">
        {filteredRegistrations.length === 0 ? (
          <Card className="p-8 text-center bg-white border-2 border-brand-green/20">
            <Calendar className="h-12 w-12 text-slate-gray/40 mx-auto mb-4" />
            <h3 className="font-serif font-bold text-xl text-slate-gray mb-2">No Registrations Found</h3>
            <p className="text-slate-gray/60">
              {searchTerm || statusFilter !== 'all' 
                ? 'Try adjusting your search or filters'
                : 'No event registrations yet'
              }
            </p>
          </Card>
        ) : (
          filteredRegistrations.map((registration) => (
            <Card key={registration.id} className="p-6 bg-white border-2 border-brand-green/20 hover:shadow-lg transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                {/* Registration Info */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-serif font-bold text-xl text-slate-gray flex items-center gap-2">
                        <User className="h-5 w-5 text-brand-green" />
                        {registration.first_name} {registration.last_name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-gray/60">
                        <div className="flex items-center gap-1">
                          <Mail className="h-4 w-4" />
                          {registration.email}
                        </div>
                        <div className="flex items-center gap-1">
                          <Phone className="h-4 w-4" />
                          {registration.phone}
                        </div>
                      </div>
                    </div>
                    <Badge className={getStatusColor(registration.status)}>
                      {registration.status}
                    </Badge>
                  </div>

                  {/* Event Details */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-brand-green" />
                      <span className="font-medium">Event:</span>
                      <span>{registration.event_title}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-brand-green" />
                      <span className="font-medium">Date:</span>
                      <span>{formatDate(registration.event_date)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-brand-green" />
                      <span className="font-medium">Location:</span>
                      <span>{registration.event_location}</span>
                    </div>
                  </div>

                  {/* Special Requirements */}
                  {registration.special_requirements && (
                    <div className="bg-soft-white p-3 rounded-lg">
                      <p className="text-sm text-slate-gray/80">
                        <span className="font-medium">Special Requirements:</span>{' '}
                        {registration.special_requirements}
                      </p>
                    </div>
                  )}

                  <p className="text-xs text-slate-gray/40">
                    Registered on {formatDate(registration.created_at)}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2 lg:w-48">
                  <select
                    value={registration.status}
                    onChange={(e) => updateStatus(registration.id, e.target.value)}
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
                    onClick={() => window.open(`mailto:${registration.email}`, '_blank')}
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