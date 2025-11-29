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
  ExternalLink,
  Play,
  Youtube,
} from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { formatPrice } from "@/lib/utils/priceFormat";

// YouTube utility functions
const extractYouTubeId = (url: string): string | null => {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?#]+)/,
    /youtube\.com\/watch\?.*v=([^&?#]+)/,
    /youtu\.be\/([^&?#]+)/,
    /youtube\.com\/embed\/([^&?#]+)/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }
  return null;
};

const getYouTubeThumbnail = (videoId: string): string => {
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
};

const getYouTubeEmbedUrl = (videoId: string): string => {
  return `https://www.youtube.com/embed/${videoId}`;
};

const isYouTubeVideo = (url: string): boolean => {
  return extractYouTubeId(url) !== null;
};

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

export default function HomePage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [featuredEvent, setFeaturedEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [playingVideo, setPlayingVideo] = useState(false);
  const supabase = createClient();

  const testimonials = [
    {
      quote:
        "We went from daily power struggles to daily laughter — in just weeks.",
      author: "Maya, Parent of 2",
      image: "happy parent smiling warmly authentic portrait natural lighting",
    },
    {
      quote:
        "Tumi helped me find my confidence as a parent. I finally feel like I know what I'm doing.",
      author: "James, Single Father",
      image: "confident father portrait warm lighting genuine smile",
    },
    {
      quote:
        "The tools I learned transformed not just my parenting, but our entire family dynamic.",
      author: "Sarah & David, Parents of 3",
      image: "happy couple parents smiling together warm natural light",
    },
  ];

  useEffect(() => {
    fetchFeaturedEvent();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const fetchFeaturedEvent = async () => {
    try {
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .eq("is_featured", true)
        .gte("event_date", new Date().toISOString())
        .order("event_date", { ascending: true })
        .limit(1);

      if (!error && data && data.length > 0) {
        setFeaturedEvent(data[0]);
      }
    } catch (error) {
      console.error("Error fetching featured event:", error);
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
    };
  };

  const handlePlayVideo = () => {
    setPlayingVideo(true);
  };

  const handleCloseVideo = () => {
    setPlayingVideo(false);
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

  const getVideoThumbnail = (event: Event) => {
    const hasVideo = !!event.video_url;
    const isYouTube = hasVideo && isYouTubeVideo(event.video_url);

    if (isYouTube) {
      const videoId = extractYouTubeId(event.video_url);
      return videoId ? getYouTubeThumbnail(videoId) : null;
    }

    // For regular videos, use the video URL itself as the poster
    return event.video_url;
  };

  const renderMediaContent = (event: Event) => {
    const hasVideo = !!event.video_url;
    const isYouTube = hasVideo && isYouTubeVideo(event.video_url);

    const posterImage =
      event.poster_image || getVideoThumbnail(event) || event.image_url;

    // Priority 1: Video Player (when playing)
    if (hasVideo) {
      return (
        <div className="relative bg-black rounded-xl sm:rounded-2xl overflow-hidden">
          <div className="aspect-video w-full">
            {" "}
            {/* Maintain 16:9 aspect ratio */}
            {isYouTube ? (
              <iframe
                src={
                  getYouTubeEmbedUrl(extractYouTubeId(event.video_url)!) +
                  "?autoplay=1"
                }
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                src={event.video_url}
                className="w-full h-full object-contain"
                controls
                autoPlay
              >
                Your browser does not support the video tag.
              </video>
            )}
          </div>
          <button
            onClick={handleCloseVideo}
            className="absolute top-3 right-3 bg-black/70 text-white p-2 rounded-full hover:bg-black/90 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      );
    }

    // Priority 2: Video Thumbnail
    if (hasVideo) {
      return (
        <div className="relative bg-black rounded-xl sm:rounded-2xl overflow-hidden">
          <div
            className="aspect-video w-full relative cursor-pointer group"
            onClick={handlePlayVideo}
          >
            {/* Thumbnail Image */}
            {posterImage ? (
              <img
                src={posterImage}
                alt={event.title}
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="w-full h-full bg-brand-green/10 flex items-center justify-center">
                <div className="text-slate-gray/40">No media</div>
              </div>
            )}

            {/* Play Button Overlay */}
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div
                className={`p-3 rounded-full ${isYouTube ? "bg-red-600" : "bg-brand-green"} text-white hover:scale-110 transition-transform duration-300`}
              >
                {isYouTube ? (
                  <Youtube className="h-6 w-6" />
                ) : (
                  <Play className="h-6 w-6 fill-current" />
                )}
              </div>
            </div>

            {/* Video Badges */}
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              {isYouTube && (
                <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                  <ExternalLink className="h-3 w-3" />
                  YouTube
                </span>
              )}
            </div>

            {/* Video Indicator */}
            {isYouTube && (
              <div className="absolute top-3 left-3 bg-brand-green text-white px-2 py-1 rounded-full text-xs font-bold">
                VIDEO
              </div>
            )}
          </div>
        </div>
      );
    }

    // Priority 3: Image only
    if (posterImage) {
      return (
        <div className="relative bg-gray-100 rounded-xl sm:rounded-2xl overflow-hidden">
          <div className="aspect-video w-full">
            <img
              src={posterImage}
              alt={event.title}
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      );
    }

    // Priority 4: Placeholder
    return (
      <div className="aspect-video w-full bg-brand-green/10 rounded-xl sm:rounded-2xl flex items-center justify-center">
        <div className="text-slate-gray/40">No media</div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] sm:min-h-[80vh] flex items-center justify-center px-4 py-8 sm:py-12 bg-white overflow-hidden">
        <div className="relative z-10 text-center max-w-5xl mx-auto space-y-4 sm:space-y-6">
          <div className="mb-4 sm:mb-6 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-brand-green/10 to-brand-gold/10 rounded-full blur-xl opacity-30"></div>
              <img
                src="/images/parenting-hero.png"
                alt="Warm illustration of parent and child reading together, representing connection and learning"
                className="relative w-80 h-60 sm:w-96 sm:h-72 md:w-[450px] md:h-80 lg:w-[500px] lg:h-80 rounded-2xl sm:rounded-3xl object-cover shadow-xl sm:shadow-2xl border-2 sm:border-4 border-[#568203]/40 sm:border-[#568203]/60 transition-all duration-500 hover:scale-105 hover:shadow-3xl transform-gpu hover:border-[#568203]/80"
              />
            </div>
          </div>

          <h1 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight text-slate-gray px-2">
            Parenting with{" "}
            <span className="text-brand-green relative">
              Confidence
              <div className="absolute -bottom-1 sm:-bottom-2 left-0 right-0 h-0.5 sm:h-1 bg-brand-green/30 rounded-full"></div>
            </span>
            ,{" "}
            <span className="text-brand-green relative">
              Connection
              <div className="absolute -bottom-1 sm:-bottom-2 left-0 right-0 h-0.5 sm:h-1 bg-brand-green/30 rounded-full"></div>
            </span>
            , and{" "}
            <span className="text-brand-green relative">
              Calm
              <div className="absolute -bottom-1 sm:-bottom-2 left-0 right-0 h-0.5 sm:h-1 bg-brand-green/30 rounded-full"></div>
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-gray/80 max-w-3xl mx-auto leading-relaxed font-medium px-4">
            Guiding you through every stage of your parenting journey with
            empathy and proven strategies.
          </p>

          <div className="pt-2 sm:pt-3">
            <a href="/contact">
              <Button
                size="lg"
                className="bg-[#568203] hover:bg-[#568203]/90 text-white px-8 sm:px-12 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-2xl shadow-xl transform-gpu border-2 sm:border-4 border-[#568203]/20 hover:border-[#568203]/40"
              >
                Book Session
                <ArrowRight className="ml-2 sm:ml-3 h-5 w-5 sm:h-6 sm:w-6" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent"></div>

      {/* About the Company Section */}
      {/* About Section */}
      <section
        id="about"
        className="py-12 sm:py-16 px-4 bg-gradient-to-b from-white to-soft-white/50"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="space-y-4 sm:space-y-6">
              <div className="text-center md:text-left">
                <h2 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-slate-gray mb-3 sm:mb-4">
                  About Parenting With Tumi
                </h2>
                <div className="w-16 sm:w-20 h-1 bg-brand-green rounded-full mx-auto md:mx-0"></div>
              </div>

              <blockquote className="font-serif italic text-lg sm:text-xl md:text-2xl text-slate-gray border-l-4 border-brand-green pl-6 sm:pl-8 py-3 sm:py-4 bg-gray-50 rounded-r-lg mx-4 md:mx-0 shadow-sm">
                "We believe every child deserves a parent who feels equipped,
                empowered, and deeply connected."
              </blockquote>

              <p className="text-base sm:text-lg md:text-xl text-slate-gray/80 leading-relaxed text-center md:text-left">
                Founded with a passion for strengthening family bonds, We are
                dedicated to supporting parents through every stage of their
                journey.
              </p>

              <p className="text-base sm:text-lg md:text-xl text-slate-gray/80 leading-relaxed text-center md:text-left">
                We help families transform their relationships and build lasting
                connections that matter.
              </p>

              <p className="text-base sm:text-lg md:text-xl text-slate-gray/80 leading-relaxed text-center md:text-left">
                Whether you are a first-time parent, preparing to welcome a
                little one, or navigating the everyday realities of raising
                children, we walk beside you with guidance that is practical,
                compassionate, and tailored to your unique story.
              </p>
            </div>

            <div className="relative order-first md:order-last">
              <div className="absolute -inset-4 bg-gradient-to-br from-brand-green/10 to-brand-gold/10 rounded-3xl blur-xl"></div>
              <img
                src="/images/about-coaching.png"
                alt="Virtual parent coaching session showing warm, supportive online consultation"
                className="relative w-full rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl transition-all duration-500 hover:shadow-3xl hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent"></div>

      {/* Upcoming Events Section */}
      {/* Events Section */}
      <section
        id="events"
        className="py-12 sm:py-16 px-4 bg-gradient-to-br from-brand-green/5 via-white to-brand-gold/5 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-64 h-64 bg-brand-green rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-brand-gold rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-brand-green/10 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 transition-all duration-300 hover:bg-brand-green/20 hover:scale-110 hover:rotate-3">
              <Star className="h-8 w-8 sm:h-10 sm:w-10 text-brand-green" />
            </div>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-slate-gray mb-4 sm:mb-6">
              {featuredEvent ? "Featured Event" : "Upcoming Events"}
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-brand-green rounded-full mx-auto mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg md:text-xl text-slate-gray/80 max-w-3xl mx-auto leading-relaxed px-4">
              {featuredEvent
                ? "Join our featured workshop designed to transform your parenting journey."
                : "Stay tuned for our upcoming workshops and events."}
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center">
              <div className="w-12 h-12 border-4 border-brand-green border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : featuredEvent ? (
            <div className="flex justify-center">
              <div className="group p-6 sm:p-8 bg-white border-2 border-brand-green/20 shadow-xl sm:shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 transform-gpu rounded-2xl sm:rounded-3xl relative overflow-hidden max-w-2xl w-full">
                <div className="absolute top-0 right-0 bg-brand-green text-white px-4 sm:px-6 py-1 sm:py-2 rounded-bl-xl sm:rounded-bl-2xl font-bold text-xs sm:text-sm">
                  FEATURED
                </div>
                <div className="space-y-4 sm:space-y-6">
                  {/* Media Content */}
                  {renderMediaContent(featuredEvent)}

                  <div className="flex items-center justify-between text-xs sm:text-sm text-brand-green font-bold">
                    <span className="bg-brand-green/10 px-3 sm:px-4 py-1 sm:py-2 rounded-full">
                      {featuredEvent.event_type}
                    </span>
                    <span>
                      {formatEventDate(featuredEvent.event_date).date}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-xl sm:text-2xl md:text-3xl text-slate-gray text-center">
                    {featuredEvent.title}
                  </h3>

                  <p className="text-sm sm:text-base md:text-lg text-slate-gray/80 leading-relaxed text-center px-2">
                    {featuredEvent.description}
                  </p>

                  {featuredEvent.included_items &&
                    featuredEvent.included_items.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 text-slate-gray/70">
                        {featuredEvent.included_items
                          .slice(0, 3)
                          .map((item, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-2 justify-center sm:justify-start"
                            >
                              <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-brand-green flex-shrink-0" />
                              <span className="text-xs sm:text-sm">{item}</span>
                            </div>
                          ))}
                      </div>
                    )}

                  <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:pt-4">
                    <div className="text-center">
                      <span className="text-2xl sm:text-3xl font-bold text-brand-green">
                        {formatPrice(featuredEvent.price)}
                      </span>
                      {featuredEvent.original_price > 0 &&
                        featuredEvent.original_price > featuredEvent.price &&
                        featuredEvent.price > 0 && (
                          <span className="text-slate-gray/60 line-through ml-2 text-lg">
                            {formatPrice(featuredEvent.original_price)}
                          </span>
                        )}
                      {featuredEvent.spots_left > 0 && (
                        <div className="text-xs sm:text-sm text-red-600 font-medium mt-1">
                          Only {featuredEvent.spots_left} spots left!
                        </div>
                      )}
                    </div>
                    <Button
                      onClick={() => handleRegistrationClick(featuredEvent)}
                      className="bg-[#568203] text-white hover:bg-[#568203]/90 px-8 sm:px-10 py-3 sm:py-4 text-base sm:text-lg font-bold rounded-xl sm:rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-lg w-full sm:w-auto"
                    >
                      {featuredEvent.use_external_registration ? (
                        <>
                          Register on Eventbrite
                          <ExternalLink className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                        </>
                      ) : (
                        <>
                          Register Now
                          <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                        </>
                      )}
                    </Button>
                    {featuredEvent.use_external_registration && (
                      <p className="text-xs text-slate-gray/60 text-center">
                        You'll be redirected to our trusted registration partner
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-slate-gray/60 text-lg mb-4">
                No featured events at the moment.
              </p>
              <p className="text-slate-gray/50 text-sm">
                Check back soon for upcoming workshops and events!
              </p>
            </div>
          )}
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent"></div>

      {/* Our Services Section */}
      {/* Services Section */}
      <section id="services" className="py-12 sm:py-16 px-4 bg-soft-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-slate-gray mb-4 sm:mb-6">
              Our Services
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-brand-green rounded-full mx-auto mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg md:text-xl text-slate-gray/80 max-w-3xl mx-auto leading-relaxed px-4">
              Comprehensive coaching services designed to support you through
              every aspect of your parenting journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                title: "One-on-One Coaching",
                description:
                  "Personalised coaching sessions tailored to your unique family dynamics and parenting challenges",
                image: "/images/one-on-one-coaching.png",
                accent: "bg-brand-green/10 border-brand-green/20",
              },
              {
                title: "Group Workshops",
                description:
                  "Interactive workshops where parents learn together and build supportive community connections",
                image: "/images/group-workshop.png", // Updated to use the new group workshop image
                accent: "bg-brand-gold/10 border-brand-gold/20",
              },
              {
                title: "Family Assessments",
                description:
                  "Comprehensive evaluations to identify strengths and areas for growth in your family dynamics",
                image: "/images/group-assessment.png", // Added group assessment image
                accent: "bg-brand-green/15 border-brand-green/25",
              },
            ].map((service, index) => (
              <Card
                key={index}
                className={`group p-6 sm:p-8 bg-white border-2 ${service.accent} shadow-lg sm:shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 sm:hover:-translate-y-4 transform-gpu rounded-xl sm:rounded-2xl`}
              >
                <div className="space-y-4 sm:space-y-6">
                  <div className="relative overflow-hidden rounded-lg sm:rounded-xl">
                    <img
                      src={
                        service.image.startsWith("/")
                          ? service.image
                          : `/placeholder.svg?height=200&width=300&query=${service.image}`
                      }
                      alt={service.title}
                      className="w-full h-48 sm:h-56 md:h-64 object-cover transition-all duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <h3 className="font-serif font-bold text-lg sm:text-xl md:text-2xl text-slate-gray text-center">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg text-slate-gray/80 leading-relaxed text-center">
                    {service.description}
                  </p>
                  <Button className="w-full bg-[#568203] text-white hover:bg-[#568203]/90 transition-all duration-300 font-bold py-3 sm:py-4 text-base sm:text-lg hover:scale-105 hover:shadow-lg rounded-lg sm:rounded-xl border-2 border-[#568203] hover:border-[#568203]/80">
                    Book Session
                    <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent"></div>

      {/* Client Stories Section */}
      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="py-12 sm:py-16 px-4 bg-gradient-to-b from-white to-soft-white/30"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-slate-gray mb-4 sm:mb-6">
              What Our Customers Say
            </h2>
            <div className="w-20 sm:w-24 h-1 bg-brand-green rounded-full mx-auto"></div>
          </div>

          <div className="relative h-64 sm:h-80 overflow-hidden">
            {testimonials.map((story, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                  index === currentTestimonial
                    ? "opacity-100 translate-x-0"
                    : index < currentTestimonial
                      ? "opacity-0 -translate-x-full"
                      : "opacity-0 translate-x-full"
                }`}
              >
                <div className="flex flex-col items-center gap-4 sm:gap-8 p-4 sm:p-8 bg-white rounded-xl sm:rounded-2xl shadow-lg border border-brand-green/10 h-full">
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <div className="absolute -inset-2 bg-gradient-to-br from-brand-green/20 to-brand-gold/20 rounded-full blur-lg opacity-60"></div>
                      <img
                        src={`/abstract-geometric-shapes.png?height=120&width=120&query=${story.image}`}
                        alt={story.author}
                        className="relative w-20 h-20 sm:w-28 sm:h-28 rounded-full object-cover shadow-lg sm:shadow-xl border-2 sm:border-4 border-white"
                      />
                    </div>
                  </div>
                  <div className="flex-1 text-center">
                    <blockquote className="font-sans text-lg sm:text-xl md:text-2xl lg:text-3xl text-slate-gray mb-3 sm:mb-6 leading-relaxed font-medium px-2">
                      "{story.quote}"
                    </blockquote>
                    <cite className="text-brand-green font-bold text-base sm:text-lg md:text-xl font-sans">
                      — {story.author}
                    </cite>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center space-x-2 sm:space-x-3 mt-6 sm:mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial
                    ? "bg-brand-green scale-125"
                    : "bg-brand-green/30 hover:bg-brand-green/60"
                }`}
                aria-label={`View testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent"></div>

      {/* Closing Invitation Section */}
      {/* Closing Section */}
      <section className="py-12 sm:py-16 px-4 bg-gradient-to-br from-brand-gold via-brand-gold to-brand-gold/90 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-5xl mx-auto text-center space-y-4 sm:space-y-6">
          <h2 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight text-black px-4">
            Ready to Transform Your Parenting Journey?
          </h2>

          <p className="text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-medium text-black px-4">
            Every great parent started exactly where you are now. Let's take the
            next step together.
          </p>

          <div className="flex justify-center pt-2 sm:pt-4">
            <a href="/contact">
              <Button
                size="lg"
                className="bg-[#568203] text-white hover:bg-[#568203]/90 px-8 sm:px-12 py-4 sm:py-6 text-lg sm:text-xl font-bold rounded-full transition-all duration-300 hover:scale-110 shadow-xl sm:shadow-2xl hover:shadow-3xl border-2 sm:border-4 border-[#568203]/20"
              >
                Book Session
                <ArrowRight className="ml-2 sm:ml-3 h-5 w-5 sm:h-6 sm:w-6" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent"></div>
    </div>
  );
}
