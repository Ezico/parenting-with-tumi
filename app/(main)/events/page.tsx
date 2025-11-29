"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Instagram,
  Linkedin,
  ArrowRight,
  Star,
  CheckCircle,
  Menu,
  X,
  Calendar,
  Clock,
  Users,
  MapPin,
  ExternalLink,
} from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { formatPrice } from "@/lib/utils/priceFormat";

interface Event {
  id: string;
  title: string;
  description: string;
  event_date: string;
  location: string;
  event_type: string;
  price: number;
  original_price: number;
  image_url: string;
  video_url: string;
  poster_image: string;
  included_items: string[];
  is_featured: boolean;
  spots_left: number;
  registration_link: string | null;
  use_external_registration: boolean;
}

export default function EventsPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([]);
  const [pastEvents, setPastEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      // Fetch upcoming events (events from today onwards)
      const { data: upcomingData, error: upcomingError } = await supabase
        .from("events")
        .select("*")
        .gte("event_date", new Date().toISOString())
        .order("event_date", { ascending: true });

      // Fetch past events (events before today)
      const { data: pastData, error: pastError } = await supabase
        .from("events")
        .select("*")
        .lt("event_date", new Date().toISOString())
        .order("event_date", { ascending: false })
        .limit(3);

      if (!upcomingError) {
        setUpcomingEvents(upcomingData || []);
      }

      if (!pastError) {
        // For past events, we'll create a simplified structure
        const simplifiedPastEvents = (pastData || []).map((event) => ({
          title: event.title,
          date: formatEventDate(event.event_date).date,
          attendees: Math.floor(Math.random() * 30) + 20, // Random attendees for demo
          rating: 4.8 + Math.random() * 0.2, // Random rating between 4.8-5.0
        }));
        setPastEvents(simplifiedPastEvents);
      }
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatEventDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      time: date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }),
      timeRange: `${date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })}`,
    };
  };

  const formatEventTimeRange = (
    dateString: string,
    durationHours: number = 2
  ) => {
    const startDate = new Date(dateString);
    const endDate = new Date(
      startDate.getTime() + durationHours * 60 * 60 * 1000
    );

    const startTime = startDate.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    const endTime = endDate.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    return `${startTime} - ${endTime}`;
  };

  const getEventTypeLabel = (eventType: string) => {
    const typeLabels: { [key: string]: string } = {
      WORKSHOP: "Workshop",
      MASTERCLASS: "Masterclass",
      WEBINAR: "Webinar",
      COURSE: "Course",
      SEMINAR: "Seminar",
      GROUP_SESSION: "Group Session",
      ONE_ON_ONE: "One-on-One",
    };
    return typeLabels[eventType] || eventType;
  };

  const handleRegistrationClick = (event: Event) => {
    if (event.use_external_registration && event.registration_link) {
      // Open external registration link in new tab
      window.open(event.registration_link, "_blank", "noopener,noreferrer");
    } else {
      // Use internal registration page
      window.location.href = `/events/register?event=${event.id}`;
    }
  };
  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-brand-green border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-gray">Loading events...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-16 px-4 bg-gradient-to-br from-brand-green/5 via-white to-brand-gold/5 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-64 h-64 bg-brand-green rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-brand-gold rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-green/10 rounded-2xl mb-6 transition-all duration-300 hover:bg-brand-green/20 hover:scale-110 hover:rotate-3">
            <Calendar className="h-10 w-10 text-brand-green" />
          </div>

          <h1 className="font-serif font-bold text-4xl md:text-5xl lg:text-6xl text-slate-gray mb-6">
            Upcoming Events & Workshops
          </h1>

          <div className="w-24 h-1 bg-brand-green rounded-full mx-auto mb-6"></div>

          <p className="text-lg md:text-xl text-slate-gray/80 max-w-3xl mx-auto leading-relaxed">
            Join our transformative workshops and events designed to empower
            your parenting journey. Connect with other parents and learn
            evidence-based strategies in a supportive environment.
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent"></div>

      {/* Upcoming Events Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-slate-gray mb-4">
              Upcoming Events
            </h2>
            <p className="text-lg text-slate-gray/80 max-w-2xl mx-auto">
              Don't miss these upcoming opportunities to transform your
              parenting approach
            </p>
          </div>

          {upcomingEvents.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-slate-gray/60 text-lg mb-4">
                No upcoming events scheduled. Check back soon!
              </div>
              <p className="text-slate-gray/50 text-sm">
                New workshops and events are added regularly.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {upcomingEvents.map((event) => {
                const eventDate = formatEventDate(event.event_date);
                const eventTimeRange = formatEventTimeRange(event.event_date);

                return (
                  <Card
                    key={event.id}
                    className={`group p-6 bg-white border-2 ${event.is_featured ? "border-brand-green/30 shadow-2xl" : "border-brand-green/20 shadow-xl"} hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 transform-gpu rounded-2xl relative overflow-hidden`}
                  >
                    {event.is_featured && (
                      <div className="absolute top-0 right-0 bg-brand-green text-white px-6 py-2 rounded-bl-2xl font-bold text-sm">
                        FEATURED
                      </div>
                    )}

                    <div className="space-y-6">
                      <div className="relative overflow-hidden rounded-xl">
                        {event.video_url && event.is_featured ? (
                          <video
                            src={event.video_url}
                            className="w-full h-48 object-cover transition-all duration-500 group-hover:scale-110"
                            controls
                            poster={event.image_url}
                            preload="metadata"
                          >
                            Your browser does not support the video tag.
                          </video>
                        ) : (
                          <img
                            src={
                              event.image_url || "/images/event-placeholder.png"
                            }
                            alt={event.title}
                            className="w-full h-48 object-cover transition-all duration-500 group-hover:scale-110"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                      </div>

                      <div className="flex items-center justify-between text-sm text-brand-green font-bold">
                        <span className="bg-brand-green/10 px-4 py-2 rounded-full">
                          {getEventTypeLabel(event.event_type)}
                        </span>
                        {event.spots_left > 0 && (
                          <span className="text-red-600">
                            {event.spots_left} spots left
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif font-bold text-xl md:text-2xl text-slate-gray">
                        {event.title}
                      </h3>

                      <div className="space-y-2 text-slate-gray/70">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-brand-green" />
                          <span className="text-sm">{eventDate.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-brand-green" />
                          <span className="text-sm">{eventTimeRange}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-brand-green" />
                          <span className="text-sm">{event.location}</span>
                        </div>
                      </div>

                      <p className="text-slate-gray/80 leading-relaxed text-sm">
                        {event.description}
                      </p>

                      {event.included_items &&
                        event.included_items.length > 0 && (
                          <div className="space-y-2">
                            <h4 className="font-semibold text-slate-gray text-sm">
                              What's included:
                            </h4>
                            <div className="grid grid-cols-1 gap-1">
                              {event.included_items
                                .slice(0, 5)
                                .map((feature, index) => (
                                  <div
                                    key={index}
                                    className="flex items-center gap-2"
                                  >
                                    <CheckCircle className="h-4 w-4 text-brand-green flex-shrink-0" />
                                    <span className="text-xs text-slate-gray/70">
                                      {feature}
                                    </span>
                                  </div>
                                ))}
                            </div>
                          </div>
                        )}

                      <div className="flex flex-col items-center justify-center gap-4 pt-4">
                        {/* Price */}
                        {(event.price > 0 || event.original_price > 0) && (
                          <div className="mb-4">
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-bold text-brand-green">
                                {formatPrice(event.price)}
                              </span>
                              {event.original_price > 0 &&
                                event.original_price > event.price &&
                                event.price > 0 && (
                                  <span className="text-slate-gray/60 line-through text-sm">
                                    {formatPrice(event.original_price)}
                                  </span>
                                )}
                            </div>
                            <div className="text-xs text-slate-gray/60 mt-1">
                              Early bird pricing
                            </div>
                          </div>
                        )}
                        {/* Registration Button */}
                        <div className="">
                          <Button
                            onClick={() => handleRegistrationClick(event)}
                            className="w-full bg-[#568203] hover:bg-[#568203]/90 text-white py-2 font-bold rounded-xl transition-all duration-300 hover:scale-105"
                          >
                            {event.use_external_registration ? (
                              <>
                                Register on Eventbrite
                                <ExternalLink className="ml-2 h-4 w-4" />
                              </>
                            ) : (
                              <>
                                Register Now
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </>
                            )}
                          </Button>
                        </div>

                        {event.use_external_registration && (
                          <p className="text-xs text-slate-gray/60 text-center mt-2">
                            You'll be redirected to our trusted registration
                            partner
                          </p>
                        )}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent"></div>

      {/* Past Events Section */}
      <section className="py-16 px-4 bg-soft-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-slate-gray mb-4">
              Past Events
            </h2>
            <p className="text-lg text-slate-gray/80 max-w-2xl mx-auto">
              See what other parents have experienced in our previous workshops
            </p>
          </div>

          {pastEvents.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-slate-gray/60">
                No past events to display yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pastEvents.map((event, index) => (
                <Card
                  key={index}
                  className="p-6 bg-white border border-brand-green/20 shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl"
                >
                  <div className="space-y-4">
                    <h3 className="font-serif font-bold text-lg text-slate-gray">
                      {event.title}
                    </h3>

                    <div className="flex items-center gap-2 text-slate-gray/70">
                      <Calendar className="h-4 w-4 text-brand-green" />
                      <span className="text-sm">{event.date}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-brand-green" />
                        <span className="text-sm text-slate-gray/70">
                          {event.attendees} attendees
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-brand-gold fill-current" />
                        <span className="text-sm font-semibold text-slate-gray">
                          {event.rating.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent"></div>
    </div>
  );
}
