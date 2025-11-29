"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Instagram, Linkedin, ArrowRight, Star, CheckCircle, Menu, X, Users, Target, Gift } from "lucide-react"
import { useState } from "react"

export default function WorkshopPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white">
      

      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center px-4 py-12 bg-gradient-to-br from-brand-green/5 via-white to-brand-gold/5 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-64 h-64 bg-brand-green rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-brand-gold rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto space-y-6">
          <div className="mb-6 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-brand-green/10 to-brand-gold/10 rounded-full blur-xl opacity-30"></div>
              <img
                src="/images/workshop-cover.png"
                alt="Confident Parent Workshop - Professional parenting coach presenting to engaged parents"
                className="relative w-80 h-60 sm:w-96 sm:h-72 md:w-[450px] md:h-80 rounded-2xl object-cover shadow-2xl border-4 border-[#568203]/40 transition-all duration-500 hover:scale-105 hover:shadow-3xl"
              />
            </div>
          </div>

          <h1 className="font-serif font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight text-slate-gray">
            Confident Parent{" "}
            <span className="text-brand-green relative">
              Workshop
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-brand-green/30 rounded-full"></div>
            </span>
          </h1>

          <p className="text-xl sm:text-2xl md:text-3xl text-slate-gray/80 max-w-4xl mx-auto leading-relaxed font-medium">
            Transform your parenting journey with proven tools, strategies, and support
          </p>

          <div className="pt-4">
            <a
              href="https://www.eventbrite.co.uk/e/begin-within-a-vision-board-experience-for-parents-future-parents-tickets-1603562080349?aff=oddtdtcreator"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="bg-[#568203] hover:bg-[#568203]/90 text-white px-12 py-6 text-xl font-bold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-2xl shadow-xl"
              >
                Sign up on EventBrite
                <ArrowRight className="ml-3 h-6 w-6" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* What You'll Gain Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-slate-gray mb-6">
              What You'll Gain
            </h2>
            <div className="w-24 h-1 bg-brand-green rounded-full mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Target className="h-8 w-8" />,
                title: "Practical Tools",
                description: "Learn proven strategies for managing everyday parenting challenges with less stress.",
              },
              {
                icon: <Star className="h-8 w-8" />,
                title: "Confidence Boost",
                description: "Build self-assurance in your decisions as a parent.",
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "Stronger Connections",
                description: "Discover ways to communicate more effectively and bond with your child.",
              },
              {
                icon: <CheckCircle className="h-8 w-8" />,
                title: "Clarity",
                description: "Feel guided, not overwhelmed, with clear steps you can put into action right away.",
              },
            ].map((benefit, index) => (
              <Card
                key={index}
                className="group p-6 bg-white border-2 border-brand-green/10 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 rounded-xl"
              >
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-brand-green/10 rounded-xl flex items-center justify-center mx-auto transition-all duration-300 group-hover:bg-brand-green/20 group-hover:scale-110">
                    <div className="text-brand-green">{benefit.icon}</div>
                  </div>
                  <h3 className="font-serif font-bold text-xl text-slate-gray">{benefit.title}</h3>
                  <p className="text-slate-gray/80 leading-relaxed">{benefit.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For Section */}
      <section className="py-16 px-4 bg-soft-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-slate-gray mb-6">
            Perfect For Parents Who
          </h2>
          <div className="w-24 h-1 bg-brand-green rounded-full mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              "Want to feel more confident and less second-guessing",
              "Are looking for positive ways to guide their children",
              "Value a supportive, non-judgmental space to learn and grow",
            ].map((point, index) => (
              <Card
                key={index}
                className="p-6 bg-white border-2 border-brand-green/20 shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl"
              >
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-brand-green flex-shrink-0 mt-1" />
                  <p className="text-slate-gray/80 leading-relaxed text-left">{point}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop Details Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-slate-gray mb-6">
              Workshop Details
            </h2>
            <div className="w-24 h-1 bg-brand-green rounded-full mx-auto"></div>
          </div>

          <Card className="p-8 bg-gradient-to-br from-brand-green/5 to-brand-gold/5 border-2 border-brand-green/20 shadow-xl rounded-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-xl text-slate-gray mb-2">Format</h3>
                  <p className="text-slate-gray/80">Interactive, small-group coaching with 1:1 support built in</p>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-slate-gray mb-2">Duration</h3>
                  <p className="text-slate-gray/80">2-hour intensive workshop</p>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-xl text-slate-gray mb-2">Location</h3>
                  <p className="text-slate-gray/80">Online via Zoom (link provided upon registration)</p>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-slate-gray mb-2">Next Session</h3>
                  <p className="text-slate-gray/80">Saturday, March 15th, 2025 at 10:00 AM GMT</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Bonus Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-brand-gold/10 to-brand-green/10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-brand-gold/20 rounded-xl flex items-center justify-center">
              <Gift className="h-8 w-8 text-brand-gold" />
            </div>
          </div>

          <h2 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-slate-gray mb-6">
            Bonus for Participants
          </h2>
          <div className="w-24 h-1 bg-brand-green rounded-full mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              "Parent Confidence Toolkit (downloadable resource pack)",
              "Access to private parent support community",
              "Ongoing tips and guidance after the workshop",
            ].map((bonus, index) => (
              <Card
                key={index}
                className="p-6 bg-white border-2 border-brand-gold/20 shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl"
              >
                <div className="flex items-start space-x-3">
                  <Gift className="h-5 w-5 text-brand-gold flex-shrink-0 mt-1" />
                  <p className="text-slate-gray/80 leading-relaxed text-left">{bonus}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="p-8 bg-gradient-to-br from-brand-green/5 to-white border-2 border-brand-green/20 shadow-xl rounded-2xl">
            <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl text-slate-gray mb-6 leading-relaxed italic">
              "I left feeling lighter, calmer, and so much more confident in how I approach my kids. It's a must for any
              parent who wants to enjoy parenting more."
            </blockquote>
            <cite className="text-brand-green font-bold text-xl">— Sarah M., Mother of Two</cite>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-brand-green via-brand-green to-brand-green/90 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center space-y-6">
          <h2 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-white">
            Reserve Your Place Today
          </h2>

          <p className="text-xl sm:text-2xl max-w-3xl mx-auto leading-relaxed font-medium text-white/90">
            Spaces are limited so every parent gets personalized support. Don't miss your chance to join the next
            Confident Parent Workshop.
          </p>

          <div className="flex justify-center pt-4">
            <a
              href="https://www.eventbrite.co.uk/e/begin-within-a-vision-board-experience-for-parents-future-parents-tickets-1603562080349?aff=oddtdtcreator"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="bg-white text-brand-green hover:bg-white/90 px-12 py-6 text-xl font-bold rounded-full transition-all duration-300 hover:scale-110 shadow-2xl hover:shadow-3xl"
              >
                Sign Up on Eventbrite
                <ArrowRight className="ml-3 h-6 w-6" />
              </Button>
            </a>
          </div>

          <p className="text-white/80 text-sm">
            Questions?{" "}
            <a href="/contact" className="underline hover:text-white transition-colors">
              Contact us
            </a>{" "}
            for more information.
          </p>
        </div>
      </section>

     
    </div>
  )
}
