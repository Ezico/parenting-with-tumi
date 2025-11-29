"use client";

import type React from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    sessionType: "",
    childAge: "",
    message: "",
    preferredTime: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        setSubmitMessage(result.message);
        setFormData({
          name: "",
          email: "",
          phone: "",
          sessionType: "",
          childAge: "",
          message: "",
          preferredTime: "",
        });
      } else {
        setSubmitMessage(
          result.error || "Something went wrong. Please try again."
        );
      }
    } catch (error) {
      console.error("[v0] Form submission error:", error);
      setSubmitMessage(
        "Network error. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-brand-green/5 via-white to-brand-gold/5">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif font-bold text-4xl sm:text-5xl md:text-6xl text-slate-gray mb-6">
            Let's Start Your{" "}
            <span className="text-brand-green relative">
              Journey
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-brand-green/30 rounded-full"></div>
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-gray/80 max-w-2xl mx-auto leading-relaxed">
            Ready to transform your parenting approach? Book a consultation or
            get in touch to learn more about how we can support your family.
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent"></div>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="space-y-8">
              <div>
                <h2 className="font-serif font-bold text-3xl text-slate-gray mb-4">
                  Book Your Session
                </h2>
                <p className="text-lg text-slate-gray/80">
                  Fill out the form below and we'll get back to you within 24
                  hours to schedule your consultation.
                </p>
              </div>

              <Card className="p-8 border-2 border-brand-green/10 shadow-lg">
                {submitMessage && (
                  <div
                    className={`mb-6 p-4 rounded-lg ${
                      submitMessage.includes("successfully")
                        ? "bg-green-50 text-green-800 border border-green-200"
                        : "bg-red-50 text-red-800 border border-red-200"
                    }`}
                  >
                    {submitMessage}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-slate-gray mb-2"
                      >
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          handleInputChange("name", e.target.value)
                        }
                        className="border-brand-green/20 focus:border-brand-green focus:ring-brand-green/20"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-slate-gray mb-2"
                      >
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        className="border-brand-green/20 focus:border-brand-green focus:ring-brand-green/20"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-slate-gray mb-2"
                      >
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        className="border-brand-green/20 focus:border-brand-green focus:ring-brand-green/20"
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="childAge"
                        className="block text-sm font-medium text-slate-gray mb-2"
                      >
                        Child's Age Range
                      </label>
                      <Select
                        onValueChange={(value) =>
                          handleInputChange("childAge", value)
                        }
                        disabled={isSubmitting}
                      >
                        <SelectTrigger className="border-brand-green/20 focus:border-brand-green focus:ring-brand-green/20">
                          <SelectValue placeholder="Select age range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0-2">0-2 years</SelectItem>
                          <SelectItem value="3-5">3-5 years</SelectItem>
                          <SelectItem value="6-10">6-10 years</SelectItem>
                          <SelectItem value="11-15">11-15 years</SelectItem>
                          <SelectItem value="16+">16+ years</SelectItem>
                          <SelectItem value="multiple">
                            Multiple children
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="sessionType"
                        className="block text-sm font-medium text-slate-gray mb-2"
                      >
                        Session Type *
                      </label>
                      <Select
                        onValueChange={(value) =>
                          handleInputChange("sessionType", value)
                        }
                        disabled={isSubmitting}
                      >
                        <SelectTrigger className="border-brand-green/20 focus:border-brand-green focus:ring-brand-green/20">
                          <SelectValue placeholder="Select session type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="consultation">
                            Initial Consultation
                          </SelectItem>
                          <SelectItem value="one-on-one">
                            One-on-One Coaching
                          </SelectItem>
                          <SelectItem value="family">
                            Family Assessment
                          </SelectItem>
                          <SelectItem value="workshop">
                            Group Workshop
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label
                        htmlFor="preferredTime"
                        className="block text-sm font-medium text-slate-gray mb-2"
                      >
                        Preferred Time
                      </label>
                      <Select
                        onValueChange={(value) =>
                          handleInputChange("preferredTime", value)
                        }
                        disabled={isSubmitting}
                      >
                        <SelectTrigger className="border-brand-green/20 focus:border-brand-green focus:ring-brand-green/20">
                          <SelectValue placeholder="Select preferred time" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="morning">
                            Morning (9AM-12PM)
                          </SelectItem>
                          <SelectItem value="afternoon">
                            Afternoon (12PM-5PM)
                          </SelectItem>
                          <SelectItem value="evening">
                            Evening (5PM-8PM)
                          </SelectItem>
                          <SelectItem value="weekend">Weekend</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-slate-gray mb-2"
                    >
                      Tell us about your parenting goals and challenges
                    </label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) =>
                        handleInputChange("message", e.target.value)
                      }
                      rows={4}
                      className="border-brand-green/20 focus:border-brand-green focus:ring-brand-green/20"
                      placeholder="Share what you'd like to work on together..."
                      disabled={isSubmitting}
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-[#568203] hover:bg-[#568203]/90 text-white px-8 py-4 text-lg font-bold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {isSubmitting ? "Sending..." : "Book My Session"}
                    {!isSubmitting && <ArrowRight className="ml-2 h-5 w-5" />}
                  </Button>
                </form>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="font-serif font-bold text-3xl text-slate-gray mb-4">
                  Get in Touch
                </h2>
                <p className="text-lg text-slate-gray/80">
                  Have questions? We're here to help. Reach out through any of
                  these channels.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: Mail,
                    title: "Email Us",
                    content: "hello@parentingwithtumi.com",
                    description: "We'll respond within 24 hours",
                  },
                  // {
                  //   icon: Phone,
                  //   title: "Call Us",
                  //   content: "+1 (555) 123-4567",
                  //   description: "Mon-Fri, 9AM-5PM EST",
                  // },
                  {
                    icon: MapPin,
                    title: "Location",
                    content: "Virtual Sessions Available",
                    description: "Serving families worldwide",
                  },
                  {
                    icon: Clock,
                    title: "Response Time",
                    content: "Within 24 hours",
                    description: "We prioritize quick responses",
                  },
                ].map((item, index) => (
                  <Card
                    key={index}
                    className="p-6 border-2 border-brand-green/10 hover:border-brand-green/20 transition-all duration-300 hover:shadow-lg"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <item.icon className="h-6 w-6 text-brand-green" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-lg text-slate-gray mb-1">
                          {item.title}
                        </h3>
                        <p className="text-brand-green font-medium mb-1">
                          {item.content}
                        </p>
                        <p className="text-sm text-slate-gray/70">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Social Media */}
              <Card className="p-6 border-2 border-brand-green/10">
                <h3 className="font-serif font-bold text-lg text-slate-gray mb-4">
                  Follow Our Journey
                </h3>
                <div className="flex space-x-4">
                  <a
                    href="https://instagram.com/parentingwithtumi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center text-brand-green hover:bg-brand-green hover:text-white transition-all duration-300 hover:scale-110"
                    aria-label="Follow ParentingWithTumi on Instagram"
                  >
                    <Instagram className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                  </a>
                  <a
                    href="https://linkedin.com/in/parentingwithtumi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center text-brand-green hover:bg-brand-green hover:text-white transition-all duration-300 hover:scale-110"
                    aria-label="Connect with ParentingWithTumi on LinkedIn"
                  >
                    <Linkedin className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                  </a>
                </div>
              </Card>

              {/* FAQ */}
              <Card className="p-6 border-2 border-brand-green/10">
                <h3 className="font-serif font-bold text-lg text-slate-gray mb-4">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      question: "How long is a typical session?",
                      answer:
                        "Sessions are typically 60 minutes, with initial consultations lasting 90 minutes.",
                    },
                    {
                      question: "Do you offer virtual sessions?",
                      answer:
                        "Yes! We offer both in-person and virtual sessions to accommodate your needs.",
                    },
                    {
                      question: "What's your cancellation policy?",
                      answer:
                        "We require 24 hours notice for cancellations to avoid any fees.",
                    },
                  ].map((faq, index) => (
                    <div
                      key={index}
                      className="border-b border-brand-green/10 pb-3 last:border-b-0"
                    >
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-brand-green flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium text-slate-gray mb-1">
                            {faq.question}
                          </p>
                          <p className="text-sm text-slate-gray/70">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
