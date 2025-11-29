"use client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Clock, Users, CheckCircle, Star, Calendar, Menu, X, Instagram, Linkedin } from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { createClient } from '@/lib/supabase/client'

interface Course {
  id: string
  title: string
  description: string
  duration: string
  format: string
  price: number
  original_price: number | null
  image_url: string
  features: string[]
  popular: boolean
  accent_color: string
  course_slug: string
  published: boolean
  created_at: string
}


export default function CoursesPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: true })

      if (!error) {
        setCourses(data || [])
      }
    } catch (error) {
      console.error('Error fetching courses:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-brand-green border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-gray">Loading courses...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
     

      {/* Hero Section */}
      <section className="relative py-16 px-4 bg-gradient-to-br from-brand-green/5 via-white to-brand-gold/5 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-64 h-64 bg-brand-green rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-brand-gold rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-green/10 rounded-2xl mb-6 transition-all duration-300 hover:bg-brand-green/20 hover:scale-110 hover:rotate-3">
            <Star className="h-10 w-10 text-brand-green" />
          </div>

          <h1 className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl leading-tight text-slate-gray">
            Transform Your Parenting with Our
            <span className="text-brand-green relative block mt-2">
              Expert-Led Courses
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-brand-green/30 rounded-full"></div>
            </span>
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl text-slate-gray/80 max-w-3xl mx-auto leading-relaxed font-medium">
            Comprehensive programs designed to build your confidence, strengthen family connections, and create lasting
            positive change.
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent"></div>

     
     {/* Courses Grid */}
<section className="py-16 px-4 bg-soft-white">
  <div className="max-w-6xl mx-auto">
    <div className="text-center mb-12">
      <h2 className="font-serif font-bold text-3xl md:text-4xl lg:text-5xl text-slate-gray mb-6">
        Our Course Offerings
      </h2>
      <div className="w-24 h-1 bg-brand-green rounded-full mx-auto mb-6"></div>
      <p className="text-lg md:text-xl text-slate-gray/80 max-w-3xl mx-auto leading-relaxed">
        Choose the program that best fits your family's needs and parenting journey.
      </p>
    </div>

    {loading ? (
      <div className="text-center py-12">
        <p className="text-slate-gray/60">Loading courses...</p>
      </div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {courses.map((course, index) => (
          <Card
            key={course.id}
            className={`group relative p-8 bg-white border-2 ${course.accent_color} shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 transform-gpu rounded-2xl overflow-hidden`}
          >
            {course.popular && (
              <div className="absolute top-0 right-0 bg-brand-green text-white px-6 py-2 rounded-bl-2xl font-bold text-sm">
                MOST POPULAR
              </div>
            )}

            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={course.image_url || "/images/placeholder-course.png"}
                  alt={course.title}
                  className="w-full h-64 object-contain bg-gray-50 transition-all duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="space-y-4">
                <h3 className="font-serif font-bold text-2xl text-slate-gray">{course.title}</h3>

                <p className="text-slate-gray/80 leading-relaxed">{course.description}</p>

                <div className="flex flex-wrap gap-4 text-sm text-slate-gray/70">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-brand-green" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-brand-green" />
                    <span>{course.format}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-bold text-slate-gray">What's Included:</h4>
                  <ul className="space-y-2">
                    {course.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2 text-sm text-slate-gray/80">
                        <CheckCircle className="h-4 w-4 text-brand-green flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-brand-green/10">
                  <div>
                    <span className="text-3xl font-bold text-slate-gray">£{course.price}</span>
                    {course.original_price && (
                      <span className="text-slate-gray/60 line-through ml-2">£{course.original_price}</span>
                    )}
                    <div className="text-sm text-slate-gray/60">Early bird pricing</div>
                  </div>
                  <Link href={`/courses/enroll?course=${course.course_slug}`}>
                    <Button
                      className="!bg-[#568203] hover:!bg-[#568203]/90 !text-white px-6 py-3 font-bold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg !border-0"
                      style={{ backgroundColor: "#568203", color: "white" }}
                    >
                      Enroll Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    )}

    {courses.length === 0 && !loading && (
      <div className="text-center py-12">
        <p className="text-slate-gray/60 text-lg">
          No courses available at the moment. Please check back soon!
        </p>
      </div>
    )}
  </div>
</section>

      <div className="h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent"></div>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-gradient-to-br from-brand-gold via-brand-gold to-brand-gold/90 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-5xl mx-auto text-center space-y-6">
          <h2 className="font-serif font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-black">
            Ready to Start Your Parenting Transformation?
          </h2>

          <p className="text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed font-medium text-black">
            Join hundreds of parents who have already transformed their family relationships through our proven
            programs.
          </p>

          <div className="flex justify-center pt-4">
            <a href="/contact">
              <Button
                size="lg"
                className="!bg-[#568203] !text-white hover:!bg-[#568203]/90 px-12 py-6 text-xl font-bold rounded-full transition-all duration-300 hover:scale-110 shadow-2xl hover:shadow-3xl border-4 border-[#568203]/20 !border-[#568203]/20"
                style={{ backgroundColor: "#568203", color: "white" }}
              >
                Book Consultation
                <Calendar className="ml-3 h-6 w-6" />
              </Button>
            </a>
          </div>
        </div>
      </section>

    
    </div>
  )
}
