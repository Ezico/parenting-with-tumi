"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowRight, CheckCircle } from "lucide-react"
import { useState, useEffect, Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { createClient } from '@/lib/supabase/client'

interface Course {
  id: string
  title: string
  description: string
  duration: string
  format: string
  price: number
  original_price: number | null
  course_slug: string
}

interface CourseEnrollment {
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
}

function CourseEnrollmentContent() {
  const [hasSetInitialCourse, setHasSetInitialCourse] = useState(false)
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState("")
  const searchParams = useSearchParams()
  const supabase = createClient()

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    course: "",
    paymentMethod: "",
    specialRequirements: "",
  })

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('id, title, price, course_slug, description, duration, format, original_price')
        .eq('published', true)
        .order('title', { ascending: true })

      if (!error) {
        setCourses(data || [])
      }
    } catch (error) {
      console.error('Error fetching courses:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!hasSetInitialCourse && courses.length > 0) {
      const courseParam = searchParams.get("course")
      if (courseParam) {
        // Check if the course from URL exists in our courses list
        const courseExists = courses.find(course => course.course_slug === courseParam)
        if (courseExists) {
          setFormData((prev) => ({ ...prev, course: courseParam }))
        }
      }
      setHasSetInitialCourse(true)
    }
  }, [searchParams, hasSetInitialCourse, courses])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setSubmitMessage("")

    // Validate form
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.course || !formData.paymentMethod) {
      setSubmitMessage("Please fill in all required fields.")
      setSubmitting(false)
      return
    }

    // Get selected course details
    const selectedCourse = courses.find(course => course.course_slug === formData.course)
    if (!selectedCourse) {
      setSubmitMessage("Please select a valid course.")
      setSubmitting(false)
      return
    }

    try {
      // Prepare enrollment data with complete course information
      const enrollmentData: CourseEnrollment = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        course_id: selectedCourse.id,
        course_title: selectedCourse.title,
        course_description: selectedCourse.description,
        course_duration: selectedCourse.duration,
        course_format: selectedCourse.format,
        course_price: selectedCourse.price,
        course_original_price: selectedCourse.original_price,
        course_slug: selectedCourse.course_slug,
        payment_method: formData.paymentMethod,
        special_requirements: formData.specialRequirements,
        status: 'pending' // or 'confirmed' depending on your workflow
      }

      // Insert enrollment data into Supabase
      const { data, error } = await supabase
        .from('course_enrollments')
        .insert([enrollmentData])
        .select()

      if (error) {
        throw error
      }

      // Success!
      setSubmitMessage("Thank you for your enrollment! We'll contact you within 24 hours to confirm your spot and provide payment details.")
      
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        course: "",
        paymentMethod: "",
        specialRequirements: "",
      })

    } catch (error: any) {
      console.error('Enrollment submission error:', error)
      setSubmitMessage(error.message || "An error occurred during enrollment. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  // Get the selected course details for display
  const selectedCourse = courses.find(course => course.course_slug === formData.course)

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-16 px-4 bg-gradient-to-br from-brand-green/5 via-white to-brand-gold/5 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-64 h-64 bg-brand-green rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-brand-gold rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-3xl mx-auto text-center space-y-6">
          <h1 className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl leading-tight text-slate-gray">
            Enroll in Your
            <span className="text-brand-green relative block mt-2">
              Parenting Course
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-brand-green/30 rounded-full"></div>
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-gray/80 max-w-2xl mx-auto leading-relaxed">
            Take the first step towards transforming your parenting journey. Complete the form below to secure your spot.
          </p>
        </div>
      </section>

      {/* Enrollment Form */}
      <section className="py-16 px-4 bg-soft-white">
        <div className="max-w-3xl mx-auto">
          <Card className="p-8 md:p-12 bg-white border-2 border-brand-green/20 shadow-xl rounded-2xl">
            {/* Success/Error Message */}
            {submitMessage && (
              <div
                className={`mb-6 p-4 rounded-lg ${
                  submitMessage.includes("Thank you")
                    ? "bg-green-50 text-green-800 border border-green-200"
                    : "bg-red-50 text-red-800 border border-red-200"
                }`}
              >
                {submitMessage}
              </div>
            )}

            {/* Selected Course Info */}
            {selectedCourse && (
              <div className="mb-8 p-6 bg-brand-green/5 rounded-xl border border-brand-green/20">
                <h3 className="font-serif font-bold text-xl text-slate-gray mb-3">Selected Course</h3>
                <div className="space-y-2">
                  <p className="text-slate-gray/80 font-medium text-lg">{selectedCourse.title}</p>
                  <div className="flex items-center space-x-4 text-sm text-slate-gray/60">
                    <span>{selectedCourse.duration}</span>
                    <span>•</span>
                    <span>{selectedCourse.format}</span>
                  </div>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="text-2xl font-bold text-brand-green">£{selectedCourse.price}</span>
                    {selectedCourse.original_price && (
                      <span className="text-slate-gray/60 line-through text-lg">£{selectedCourse.original_price}</span>
                    )}
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div className="space-y-6">
                <h2 className="font-serif font-bold text-2xl text-slate-gray border-b border-brand-green/20 pb-4">
                  Personal Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-slate-gray font-medium">
                      First Name *
                    </Label>
                    <Input
                      id="firstName"
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      className="border-brand-green/30 focus:border-brand-green focus:ring-brand-green"
                      placeholder="Enter your first name"
                      disabled={submitting}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-slate-gray font-medium">
                      Last Name *
                    </Label>
                    <Input
                      id="lastName"
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      className="border-brand-green/30 focus:border-brand-green focus:ring-brand-green"
                      placeholder="Enter your last name"
                      disabled={submitting}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-gray font-medium">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="border-brand-green/30 focus:border-brand-green focus:ring-brand-green"
                    placeholder="your.email@example.com"
                    disabled={submitting}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-slate-gray font-medium">
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="border-brand-green/30 focus:border-brand-green focus:ring-brand-green"
                    placeholder="+1 (555) 123-4567"
                    disabled={submitting}
                  />
                </div>
              </div>

              {/* Course Selection */}
              <div className="space-y-6">
                <h2 className="font-serif font-bold text-2xl text-slate-gray border-b border-brand-green/20 pb-4">
                  Course Selection
                </h2>

                <div className="space-y-2">
                  <Label htmlFor="course" className="text-slate-gray font-medium">
                    Select Course *
                  </Label>
                  <Select 
                    value={formData.course} 
                    onValueChange={(value) => handleInputChange("course", value)}
                    disabled={submitting}
                  >
                    <SelectTrigger className="border-brand-green/30 focus:border-brand-green focus:ring-brand-green">
                      <SelectValue placeholder={loading ? "Loading courses..." : "Choose your course"} />
                    </SelectTrigger>
                    <SelectContent>
                      {courses.map((course) => (
                        <SelectItem key={course.id} value={course.course_slug}>
                          {course.title} - £{course.price}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="paymentMethod" className="text-slate-gray font-medium">
                    Preferred Payment Method *
                  </Label>
                  <Select
                    value={formData.paymentMethod}
                    onValueChange={(value) => handleInputChange("paymentMethod", value)}
                    disabled={submitting}
                  >
                    <SelectTrigger className="border-brand-green/30 focus:border-brand-green focus:ring-brand-green">
                      <SelectValue placeholder="Choose payment method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full">Pay in Full (Save 10%)</SelectItem>
                      <SelectItem value="installments">Monthly Installments</SelectItem>
                      <SelectItem value="card">Credit/Debit Card</SelectItem>
                      <SelectItem value="paypal">PayPal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Additional Information */}
              <div className="space-y-6">
                <h2 className="font-serif font-bold text-2xl text-slate-gray border-b border-brand-green/20 pb-4">
                  Additional Information
                </h2>

                <div className="space-y-2">
                  <Label htmlFor="specialRequirements" className="text-slate-gray font-medium">
                    Special Requirements or Questions (Optional)
                  </Label>
                  <Textarea
                    id="specialRequirements"
                    value={formData.specialRequirements}
                    onChange={(e) => handleInputChange("specialRequirements", e.target.value)}
                    className="border-brand-green/30 focus:border-brand-green focus:ring-brand-green min-h-32"
                    placeholder="Let us know if you have any special requirements, dietary restrictions, accessibility needs, or questions about the course..."
                    disabled={submitting}
                  />
                </div>
              </div>

              {/* What Happens Next */}
              <div className="bg-brand-green/5 rounded-xl p-6 space-y-4">
                <h3 className="font-serif font-bold text-lg text-slate-gray">What Happens Next?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-brand-green flex-shrink-0 mt-0.5" />
                    <span className="text-slate-gray/80 text-sm">
                      You'll receive a confirmation email with course details and payment instructions
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-brand-green flex-shrink-0 mt-0.5" />
                    <span className="text-slate-gray/80 text-sm">
                      Access to course materials will be provided 48 hours before the start date
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-brand-green flex-shrink-0 mt-0.5" />
                    <span className="text-slate-gray/80 text-sm">
                      Our team will contact you within 24 hours to answer any questions
                    </span>
                  </li>
                </ul>
              </div>

              {/* Submit Button */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-[#568203] hover:bg-[#568203]/90 text-white px-8 py-6 text-lg font-bold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {submitting ? "Submitting..." : "Complete Enrollment"}
                  {!submitting && <ArrowRight className="ml-2 h-5 w-5" />}
                </Button>
                <Link href="/courses" className="flex-1">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full border-2 border-brand-green text-brand-green hover:bg-brand-green hover:text-white px-8 py-6 text-lg font-bold rounded-xl transition-all duration-300 bg-transparent"
                    disabled={submitting}
                  >
                    Back to Courses
                  </Button>
                </Link>
              </div>
            </form>
          </Card>
        </div>
      </section>
    </div>
  )
}

export default function EnrollPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-lg text-slate-gray">Loading enrollment form...</div>
      </div>
    }>
      <CourseEnrollmentContent />
    </Suspense>
  )
}