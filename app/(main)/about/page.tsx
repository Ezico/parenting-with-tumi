"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Instagram, Linkedin, ArrowRight, Menu, X, Heart, Users, Award } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function AboutPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white">
     
      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 px-4 bg-gradient-to-br from-brand-green/5 via-white to-brand-gold/5 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-64 h-64 bg-brand-green rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-brand-gold rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center space-y-6">
          <h1 className="font-serif font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight text-slate-gray">
            About{" "}
            <span className="text-brand-green relative">
              ParentingWithTumi
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-brand-green/30 rounded-full"></div>
            </span>
          </h1>

          <p className="text-xl sm:text-2xl md:text-3xl text-slate-gray/80 max-w-3xl mx-auto leading-relaxed font-medium">
            Empowering parents to build stronger, more connected families through compassionate coaching.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <h2 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-slate-gray mb-4">
                  Our Mission
                </h2>
                <div className="w-20 h-1 bg-brand-green rounded-full"></div>
              </div>

              <blockquote className="font-serif italic text-2xl md:text-3xl text-slate-gray border-l-4 border-brand-green pl-8 py-6 bg-gray-50 rounded-r-lg shadow-sm">
                "We believe every child deserves a parent who feels equipped, empowered, and deeply connected."
              </blockquote>

              <p className="text-lg md:text-xl text-slate-gray/80 leading-relaxed">
                Founded with a passion for strengthening family bonds, ParentingWithTumi is dedicated to supporting
                parents through every stage of their journey. We help families transform their relationships and build
                lasting connections that matter.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-brand-green/10 to-brand-gold/10 rounded-3xl blur-xl"></div>
              <img
                src="/images/about-coaching.png"
                alt="Virtual parent coaching session showing warm, supportive online consultation"
                className="relative w-full rounded-3xl shadow-2xl transition-all duration-500 hover:shadow-3xl hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 bg-soft-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-slate-gray mb-6">
              Our Core Values
            </h2>
            <div className="w-24 h-1 bg-brand-green rounded-full mx-auto mb-6"></div>
            <p className="text-lg md:text-xl text-slate-gray/80 max-w-3xl mx-auto leading-relaxed">
              These principles guide everything we do and shape how we support families on their journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Compassion",
                description:
                  "We approach every family with empathy, understanding that parenting is both beautiful and challenging.",
                accent: "bg-brand-green/10 border-brand-green/20",
              },
              {
                icon: Users,
                title: "Connection",
                description:
                  "We believe strong family bonds are built through intentional connection and understanding.",
                accent: "bg-brand-gold/10 border-brand-gold/20",
              },
              {
                icon: Award,
                title: "Excellence",
                description: "We're committed to providing evidence-based strategies and the highest quality support.",
                accent: "bg-brand-green/15 border-brand-green/25",
              },
            ].map((value, index) => (
              <Card
                key={index}
                className={`group p-8 bg-white border-2 ${value.accent} shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 transform-gpu rounded-2xl`}
              >
                <div className="space-y-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-green/10 rounded-2xl mb-4 transition-all duration-300 group-hover:bg-brand-green/20 group-hover:scale-110 group-hover:rotate-3">
                    <value.icon className="h-8 w-8 text-brand-green" />
                  </div>
                  <h3 className="font-serif font-bold text-2xl text-slate-gray">{value.title}</h3>
                  <p className="text-lg text-slate-gray/80 leading-relaxed">{value.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-slate-gray mb-6">Our Story</h2>
            <div className="w-20 h-1 bg-brand-green rounded-full mx-auto"></div>
          </div>

          <div className="space-y-8 text-lg md:text-xl text-slate-gray/80 leading-relaxed">
            <p>
              ParentingWithTumi was born from a simple yet powerful belief: that every parent deserves to feel
              confident, connected, and calm in their parenting journey. Whether you're a first-time parent feeling
              overwhelmed, or an experienced parent facing new challenges, we understand that parenting doesn't come
              with a manual.
            </p>

            <p>
              Our approach combines evidence-based strategies with compassionate support, recognizing that every family
              is unique. We don't believe in one-size-fits-all solutions. Instead, we work with you to develop
              personalized strategies that fit your family's specific needs, values, and circumstances.
            </p>

            <p>
              Through individual coaching sessions, group workshops, and comprehensive family assessments, we've helped
              hundreds of families transform their relationships and build the strong, connected bonds they've always
              wanted. Our goal isn't just to solve immediate challenges—it's to equip you with the tools and confidence
              to navigate whatever comes next.
            </p>

            <p>
              Whether you're preparing to welcome a little one, navigating the everyday realities of raising children,
              or working through specific behavioral challenges, we walk beside you with guidance that is practical,
              compassionate, and tailored to your unique story.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-brand-gold via-brand-gold to-brand-gold/90 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center space-y-6">
          <h2 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-black">
            Ready to Start Your Journey?
          </h2>

          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-medium text-black">
            Every great parent started exactly where you are now. Let's take the next step together.
          </p>

          <div className="flex justify-center pt-4">
            <a href="/contact">
              <Button
                size="lg"
                className="bg-[#568203] text-white hover:bg-[#568203]/90 px-12 py-6 text-xl font-bold rounded-full transition-all duration-300 hover:scale-110 shadow-2xl hover:shadow-3xl border-4 border-[#568203]/20"
              >
                Book Your First Session
                <ArrowRight className="ml-3 h-6 w-6" />
              </Button>
            </a>
          </div>
        </div>
      </section>

 
    </div>
  )
}
