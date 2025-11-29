"use client";

import type React from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Calendar,
  User,
  Mail,
  Phone,
  MessageSquare,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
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
  spots_left: number;
}

interface EventRegistration {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  event_id: string;
  event_title: string;
  event_date: string;
  event_location: string;
  event_type: string;
  event_price: number;
  special_requirements: string;
  status: string;
}

function EventRegistrationContent() {
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const searchParams = useSearchParams();
  const supabase = createClient();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    event: "",
    specialRequirements: "",
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      // Fetch upcoming events (events from today onwards with available spots)
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .gte("event_date", new Date().toISOString())
        .gt("spots_left", 0)
        .order("event_date", { ascending: true });

      if (!error) {
        setEvents(data || []);

        // Check if there's an event ID in the URL
        const eventId = searchParams.get("event");
        if (eventId) {
          const eventFromUrl = data?.find((event) => event.id === eventId);
          if (eventFromUrl) {
            setSelectedEvent(eventFromUrl);
            setFormData((prev) => ({ ...prev, event: eventId }));
          }
        }
      }
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitMessage("");

    if (!selectedEvent) {
      setSubmitMessage("Please select an event to register for.");
      setSubmitting(false);
      return;
    }

    try {
      // Check if event still has available spots
      const { data: currentEvent } = await supabase
        .from("events")
        .select("spots_left")
        .eq("id", selectedEvent.id)
        .single();

      if (!currentEvent || currentEvent.spots_left <= 0) {
        setSubmitMessage(
          "Sorry, this event is now fully booked. Please select another event."
        );
        setSubmitting(false);
        return;
      }

      // Prepare registration data with complete event information
      const registrationData: EventRegistration = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        event_id: selectedEvent.id,
        event_title: selectedEvent.title,
        event_date: selectedEvent.event_date,
        event_location: selectedEvent.location,
        event_type: selectedEvent.event_type,
        event_price: selectedEvent.price,
        special_requirements: formData.specialRequirements,
        status: "confirmed",
      };

      const { error: registrationError } = await supabase
        .from("event_registrations")
        .insert([registrationData]);

      if (registrationError) {
        throw registrationError;
      }

      // Update spots_left for the event
      const { error: updateError } = await supabase
        .from("events")
        .update({ spots_left: currentEvent.spots_left - 1 })
        .eq("id", selectedEvent.id);

      if (updateError) {
        console.warn(
          "Registration saved but failed to update spots:",
          updateError
        );
      }

      // Success!
      setSubmitMessage(
        "Thank you for your registration! You'll receive a confirmation email shortly with event details."
      );

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        event: "",
        specialRequirements: "",
      });
      setSelectedEvent(null);
    } catch (error: any) {
      console.error("Registration error:", error);
      setSubmitMessage(
        error.message ||
          "An error occurred during registration. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Update selected event when event dropdown changes
    if (name === "event" && value) {
      const event = events.find((e) => e.id === value);
      setSelectedEvent(event || null);
    }
  };

  const formatEventDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatEventTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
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

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-lg text-slate-gray">Loading events...</div>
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

        <div className="relative max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-brand-green/10 rounded-2xl mb-6 transition-all duration-300 hover:bg-brand-green/20 hover:scale-110 hover:rotate-3">
            <Calendar className="h-10 w-10 text-brand-green" />
          </div>

          <h1 className="font-serif font-bold text-4xl md:text-5xl text-slate-gray mb-6">
            Register for an Event
          </h1>

          <div className="w-24 h-1 bg-brand-green rounded-full mx-auto mb-6"></div>

          <p className="text-lg md:text-xl text-slate-gray/80 max-w-2xl mx-auto leading-relaxed">
            Take the first step towards transforming your parenting journey.
            Fill out the form below to secure your spot.
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent"></div>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <Card className="p-8 md:p-12 bg-white border-2 border-brand-green/20 shadow-2xl rounded-2xl">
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

            {/* Selected Event Info */}
            {selectedEvent && (
              <div className="mb-8 p-6 bg-brand-green/5 rounded-xl border border-brand-green/20">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-serif font-bold text-xl text-slate-gray">
                    Selected Event
                  </h3>
                  <span className="bg-brand-green/10 text-brand-green px-3 py-1 rounded-full text-sm font-medium">
                    {getEventTypeLabel(selectedEvent.event_type)}
                  </span>
                </div>
                <div className="space-y-2">
                  <p className="text-slate-gray/80 font-medium text-lg">
                    {selectedEvent.title}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm text-slate-gray/60">
                    <span>{formatEventDate(selectedEvent.event_date)}</span>
                    <span>•</span>
                    <span>{formatEventTime(selectedEvent.event_date)}</span>
                    <span>•</span>
                    <span>{selectedEvent.location}</span>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-brand-green">
                        {formatPrice(selectedEvent.price)}
                      </span>
                      {selectedEvent.original_price > 0 &&
                        selectedEvent.original_price > selectedEvent.price &&
                        selectedEvent.price > 0 && (
                          <span className="text-slate-gray/60 line-through text-lg">
                            £{selectedEvent.original_price}
                          </span>
                        )}
                    </div>
                    <div className="text-sm text-slate-gray/60">
                      {selectedEvent.spots_left} spots available
                    </div>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div className="space-y-6">
                <h2 className="font-serif font-bold text-2xl text-slate-gray flex items-center gap-3">
                  <User className="h-6 w-6 text-brand-green" />
                  Personal Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label
                      htmlFor="firstName"
                      className="text-slate-gray font-medium"
                    >
                      First Name *
                    </Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="border-brand-green/30 focus:border-brand-green focus:ring-brand-green"
                      placeholder="Enter your first name"
                      disabled={submitting}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="lastName"
                      className="text-slate-gray font-medium"
                    >
                      Last Name *
                    </Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="border-brand-green/30 focus:border-brand-green focus:ring-brand-green"
                      placeholder="Enter your last name"
                      disabled={submitting}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="email"
                    className="text-slate-gray font-medium flex items-center gap-2"
                  >
                    <Mail className="h-4 w-4 text-brand-green" />
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="border-brand-green/30 focus:border-brand-green focus:ring-brand-green"
                    placeholder="your.email@example.com"
                    disabled={submitting}
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="phone"
                    className="text-slate-gray font-medium flex items-center gap-2"
                  >
                    <Phone className="h-4 w-4 text-brand-green" />
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="border-brand-green/30 focus:border-brand-green focus:ring-brand-green"
                    placeholder="+1 (555) 123-4567"
                    disabled={submitting}
                  />
                </div>
              </div>

              <div className="h-px bg-brand-green/20"></div>

              {/* Event Selection */}
              <div className="space-y-6">
                <h2 className="font-serif font-bold text-2xl text-slate-gray flex items-center gap-3">
                  <Calendar className="h-6 w-6 text-brand-green" />
                  Event Selection
                </h2>

                <div className="space-y-2">
                  <Label
                    htmlFor="event"
                    className="text-slate-gray font-medium"
                  >
                    Select Event *
                  </Label>
                  <select
                    id="event"
                    name="event"
                    required
                    value={formData.event}
                    onChange={handleInputChange}
                    disabled={submitting || events.length === 0}
                    className="w-full px-4 py-3 border border-brand-green/30 rounded-lg focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-all duration-300 text-slate-gray bg-white"
                  >
                    <option value="">
                      {events.length === 0
                        ? "No events available"
                        : "Choose an event..."}
                    </option>
                    {events.map((event) => (
                      <option key={event.id} value={event.id}>
                        {event.title} - {formatEventDate(event.event_date)} -{" "}
                        {formatPrice(event.price)}
                      </option>
                    ))}
                  </select>
                  {events.length === 0 && (
                    <p className="text-sm text-slate-gray/60 mt-2">
                      No upcoming events with available spots at the moment.
                      Please check back later.
                    </p>
                  )}
                </div>
              </div>

              <div className="h-px bg-brand-green/20"></div>

              {/* Additional Information */}
              <div className="space-y-6">
                <h2 className="font-serif font-bold text-2xl text-slate-gray flex items-center gap-3">
                  <MessageSquare className="h-6 w-6 text-brand-green" />
                  Additional Information
                </h2>

                <div className="space-y-2">
                  <Label
                    htmlFor="specialRequirements"
                    className="text-slate-gray font-medium"
                  >
                    Special Requirements or Questions (Optional)
                  </Label>
                  <Textarea
                    id="specialRequirements"
                    name="specialRequirements"
                    value={formData.specialRequirements}
                    onChange={handleInputChange}
                    className="border-brand-green/30 focus:border-brand-green focus:ring-brand-green min-h-32"
                    placeholder="Let us know if you have any dietary restrictions, accessibility needs, or questions about the event..."
                    disabled={submitting}
                  />
                </div>
              </div>

              <div className="h-px bg-brand-green/20"></div>

              {/* Benefits Reminder */}
              <div className="bg-brand-green/5 p-6 rounded-xl space-y-4">
                <h3 className="font-semibold text-slate-gray flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-brand-green" />
                  What You'll Get:
                </h3>
                <ul className="space-y-2 text-sm text-slate-gray/80">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-brand-green flex-shrink-0 mt-0.5" />
                    <span>
                      Confirmation email with event details and Zoom link
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-brand-green flex-shrink-0 mt-0.5" />
                    <span>Access to downloadable resources and materials</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-brand-green flex-shrink-0 mt-0.5" />
                    <span>Certificate of completion</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-brand-green flex-shrink-0 mt-0.5" />
                    <span>Follow-up support and community access</span>
                  </li>
                </ul>
              </div>

              {/* Submit Button */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={submitting || !selectedEvent || events.length === 0}
                  className="flex-1 bg-[#568203] hover:bg-[#568203]/90 text-white px-8 py-6 text-lg font-bold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {submitting ? "Processing..." : "Complete Registration"}
                  {!submitting && <ArrowRight className="ml-2 h-5 w-5" />}
                </Button>
                <Link href="/events" className="flex-1">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full border-2 border-brand-green/30 text-slate-gray hover:bg-brand-green/5 px-8 py-6 text-lg font-bold rounded-xl transition-all duration-300 bg-transparent"
                    disabled={submitting}
                  >
                    Back to Events
                  </Button>
                </Link>
              </div>

              <p className="text-xs text-slate-gray/60 text-center">
                By registering, you agree to our{" "}
                <a href="/terms" className="text-brand-green hover:underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="/privacy" className="text-brand-green hover:underline">
                  Privacy Policy
                </a>
              </p>
            </form>
          </Card>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent"></div>
    </div>
  );
}

export default function EventRegistrationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="text-lg text-slate-gray">
            Loading registration form...
          </div>
        </div>
      }
    >
      <EventRegistrationContent />
    </Suspense>
  );
}
