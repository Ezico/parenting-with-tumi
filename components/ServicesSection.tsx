// components/ServicesSection.tsx
'use client'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { ServicesSkeleton } from '@/components/skeletons'
import { useRouter } from 'next/navigation'

interface Service {
  id: string
  title: string
  description: string
  image_url: string
  created_at: string
}

export function ServicesSection() {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('created_at', { ascending: true })

      if (!error) {
        setServices(data || [])
      }
    } catch (error) {
      console.error('Error fetching services:', error)
    } finally {
      setLoading(false)
    }
  }

  const colorAccents = [
    "bg-brand-green/10 border-brand-green/20",
    "bg-brand-gold/10 border-brand-gold/20", 
    "bg-brand-green/15 border-brand-green/25",
    "bg-brand-gold/15 border-brand-gold/25",
    "bg-brand-green/10 border-brand-green/20",
    "bg-brand-gold/10 border-brand-gold/20"
  ]

  // Map service titles to session types for the contact form
  const getSessionTypeFromTitle = (title: string): string => {
    const titleLower = title.toLowerCase()
    
    if (titleLower.includes('consultation') || titleLower.includes('initial')) {
      return 'consultation'
    } else if (titleLower.includes('coaching') || titleLower.includes('one') || titleLower.includes('1:1')) {
      return 'one-on-one'
    } else if (titleLower.includes('family') || titleLower.includes('assessment')) {
      return 'family'
    } else if (titleLower.includes('workshop') || titleLower.includes('group')) {
      return 'workshop'
    } else {
      // Default fallback - you can customize this based on your service titles
      return 'consultation'
    }
  }

  const handleServiceClick = (service: Service) => {
    const sessionType = getSessionTypeFromTitle(service.title)
    // Navigate to contact page with service type as query parameter
    router.push(`/contact?service=${encodeURIComponent(sessionType)}`)
  }

  const handleBookSessionClick = (service: Service, e: React.MouseEvent) => {
    e.stopPropagation() // Prevent card click when button is clicked
    const sessionType = getSessionTypeFromTitle(service.title)
    router.push(`/contact?service=${encodeURIComponent(sessionType)}`)
  }

  return (
    <section id="services" className="py-12 sm:py-16 px-4 bg-soft-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-slate-gray mb-4 sm:mb-6">
            Our Services
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-brand-green rounded-full mx-auto mb-4 sm:mb-6"></div>
          <p className="text-base sm:text-lg md:text-xl text-slate-gray/80 max-w-3xl mx-auto leading-relaxed px-4">
            Comprehensive coaching services designed to support you through every aspect of your parenting journey.
          </p>
        </div>

        {loading ? (
          <ServicesSkeleton />
        ) : services.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {services.map((service, index) => (
              <Card
                key={service.id}
                className={`group p-6 sm:p-8 bg-white border-2 ${
                  colorAccents[index % colorAccents.length]
                } shadow-lg sm:shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 sm:hover:-translate-y-4 transform-gpu rounded-xl sm:rounded-2xl cursor-pointer`}
                onClick={() => handleServiceClick(service)}
              >
                <div className="space-y-4 sm:space-y-6">
                  <div className="relative overflow-hidden rounded-lg sm:rounded-xl">
                    {service.image_url ? (
                      <img
                        src={service.image_url}
                        alt={service.title}
                        className="w-full h-48 sm:h-56 md:h-64 object-cover transition-all duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-48 sm:h-56 md:h-64 bg-brand-green/10 flex items-center justify-center">
                        <div className="text-slate-gray/40 text-lg">Service Image</div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <h3 className="font-serif font-bold text-lg sm:text-xl md:text-2xl text-slate-gray text-center">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-slate-gray/80 leading-relaxed text-center">
                    {service.description}
                  </p>
                  <Button 
                    onClick={(e) => handleBookSessionClick(service, e)}
                    className="w-full bg-[#568203] text-white hover:bg-[#568203]/90 transition-all duration-300 font-bold py-3 sm:py-4 text-base sm:text-lg hover:scale-105 hover:shadow-lg rounded-lg sm:rounded-xl border-2 border-[#568203] hover:border-[#568203]/80"
                  >
                    Book Session
                    <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-gray/60 text-lg">
              Services coming soon!
            </p>
          </div>
        )}
      </div>
    </section>
  )
}