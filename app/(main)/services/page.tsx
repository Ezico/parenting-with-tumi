"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Instagram,
  Linkedin,
  ArrowRight,
  CheckCircle,
  Menu,
  X,
  Clock,
  Users,
  Heart,
  Star,
} from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { formatPrice } from "@/lib/utils/priceFormat";

interface Service {
  id: string;
  title: string;
  description: string | null;
  content: string | null;
  image_url: string | null;
  duration: string;
  price: number;
  session_type: string;
  features: string[] | null;
  popular: boolean | null;
  accent_color: string | null;
  created_at: string;
  updated_at: string;
}

export default function ServicesPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchServices() {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from("services")
          .select("*")
          .order("created_at", { ascending: true });

        if (error) {
          throw error;
        }

        setServices(data || []);
      } catch (err) {
        console.error("Error fetching services:", err);
        setError("Failed to load services. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchServices();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-brand-green border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-gray">Loading services...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error}</p>
          <Button
            onClick={() => window.location.reload()}
            className="bg-brand-green text-white"
          >
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-brand-green/5 via-white to-brand-gold/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-64 h-64 bg-brand-green rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-brand-gold rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-green/10 rounded-2xl mb-6 transition-all duration-300 hover:bg-brand-green/20 hover:scale-110 hover:rotate-3">
            <Heart className="h-10 w-10 text-brand-green" />
          </div>
          <h1 className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl text-slate-gray mb-6">
            Our <span className="text-brand-green">Services</span>
          </h1>
          <div className="w-24 h-1 bg-brand-green rounded-full mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-slate-gray/80 max-w-3xl mx-auto leading-relaxed">
            Comprehensive coaching services designed to support you through
            every aspect of your parenting journey with personalized care and
            proven strategies.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          {services.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-gray text-lg">
                No services available at the moment.
              </p>
              <p className="text-slate-gray/60 mt-2">
                Please check back later.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <Card
                  key={service.id}
                  className={`group relative p-8 bg-white border-2 ${service.accent_color || "bg-brand-green/10 border-brand-green/20"} shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 transform-gpu rounded-2xl overflow-hidden`}
                >
                  {service.popular && (
                    <div className="absolute top-0 right-0 bg-brand-gold text-white px-6 py-2 rounded-bl-2xl font-bold text-sm">
                      MOST POPULAR
                    </div>
                  )}

                  <div className="space-y-6">
                    <div className="relative overflow-hidden rounded-xl">
                      <img
                        src={service.image_url || "/placeholder.svg"}
                        alt={service.title}
                        className="w-full h-56 object-cover transition-all duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    <div className="text-center space-y-4">
                      <h3 className="font-serif font-bold text-2xl text-slate-gray">
                        {service.title}
                      </h3>
                      <p className="text-slate-gray/80 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-sm text-brand-green font-bold">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{service.duration}</span>
                      </div>
                      <div className="text-2xl font-bold text-brand-green">
                        {formatPrice(service.price)}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-bold text-slate-gray text-center">
                        What's Included:
                      </h4>
                      <ul className="space-y-2">
                        {service.features?.map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="flex items-center gap-3 text-sm text-slate-gray/80"
                          >
                            <CheckCircle className="h-4 w-4 text-brand-green flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={`/contact?session=${service.session_type}&service=${service.id}`}
                    >
                      <Button className="w-full bg-[#568203] text-white hover:bg-[#568203]/90 transition-all duration-300 font-bold py-4 text-lg hover:scale-105 hover:shadow-lg rounded-xl border-2 border-[#568203] hover:border-[#568203]/80">
                        Book Now
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 px-4 bg-soft-white">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div>
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-slate-gray mb-6">
              Why Choose Our Services?
            </h2>
            <div className="w-20 h-1 bg-brand-green rounded-full mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Users className="h-8 w-8 text-brand-green" />,
                title: "Expert Guidance",
                description:
                  "Years of experience helping families build stronger connections",
              },
              {
                icon: <Heart className="h-8 w-8 text-brand-green" />,
                title: "Compassionate Approach",
                description:
                  "Understanding and empathy at the heart of every interaction",
              },
              {
                icon: <Star className="h-8 w-8 text-brand-green" />,
                title: "Proven Results",
                description:
                  "Transformative outcomes that create lasting positive change",
              },
            ].map((benefit, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-green/10 rounded-xl">
                  {benefit.icon}
                </div>
                <h3 className="font-serif font-bold text-xl text-slate-gray">
                  {benefit.title}
                </h3>
                <p className="text-slate-gray/80 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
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
          <h2 className="font-serif font-bold text-3xl md:text-4xl lg:text-5xl leading-tight text-black">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-medium text-black">
            Choose the service that best fits your family's needs and take the
            first step toward positive change.
          </p>
          <div className="flex justify-center pt-4">
            <a href="/contact">
              <Button
                size="lg"
                className="bg-[#568203] text-white hover:bg-[#568203]/90 px-12 py-6 text-xl font-bold rounded-full transition-all duration-300 hover:scale-110 shadow-2xl hover:shadow-3xl border-4 border-[#568203]/20"
              >
                Book Consultation
                <ArrowRight className="ml-3 h-6 w-6" />
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
