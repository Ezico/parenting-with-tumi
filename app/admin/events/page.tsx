// app/admin/events/page.tsx
"use client";
import { useState, useEffect, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Plus,
  Edit,
  Trash2,
  Calendar,
  MapPin,
  Clock,
  Upload,
  X,
  CheckCircle,
  Users,
  ExternalLink,
  Link,
  Image as ImageIcon,
  Youtube,
} from "lucide-react";
import { CardGridSkeleton } from "@/components/skeletons";

import { formatPrice } from "@/lib/utils/priceFormat";
import { useImageUpload } from "@/hooks/useImageUpload";

interface Event {
  id: string;
  title: string;
  description: string;
  event_date: string;
  location: string;
  image_url: string;
  video_url: string;
  poster_image: string;
  event_type: string;
  price: number;
  original_price: number;
  included_items: string[];
  is_featured: boolean;
  spots_left: number;
  registration_link: string | null;
  use_external_registration: boolean;
  created_at: string;
  updated_at: string;
}

const EVENT_TYPES = [
  "WORKSHOP",
  "WEBINAR",
  "COURSE",
  "SEMINAR",
  "MASTERCLASS",
  "GROUP_SESSION",
  "ONE_ON_ONE",
];

const EVENT_TYPE_LABELS: { [key: string]: string } = {
  WORKSHOP: "Workshop",
  WEBINAR: "Webinar",
  COURSE: "Course",
  SEMINAR: "Seminar",
  MASTERCLASS: "Masterclass",
  GROUP_SESSION: "Group Session",
  ONE_ON_ONE: "One-on-One",
};

const DEFAULT_INCLUDED_ITEMS = [
  "Interactive activities",
  "Resource kit",
  "Q&A with Tumi",
  "Small group discussions",
  "Take-home materials",
  "Workbook",
  "Certificate",
  "Community access",
  "Recording access",
];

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

export default function EventsManagement() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const { uploading, handleImageUpload } = useImageUpload();
  const [includedItems, setIncludedItems] = useState<string[]>([]);
  const [customItem, setCustomItem] = useState("");

  // Refs for file inputs
  const imageInputRef = useRef<HTMLInputElement>(null);
  const posterInputRef = useRef<HTMLInputElement>(null);

  const [uploadingType, setUploadingType] = useState<"image" | "poster" | null>(
    null
  );
  const supabase = createClient();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .order("event_date", { ascending: true });

    if (!error) {
      setEvents(data || []);
    }
    setLoading(false);
  };

  const handleFileUploadClick = (type: "image" | "poster") => {
    setUploadingType(type);
    switch (type) {
      case "image":
        imageInputRef.current?.click();
        break;
      case "poster":
        posterInputRef.current?.click();
        break;
    }
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
    field: "image_url" | "poster_image"
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const publicUrl = await handleImageUpload(file, "event");
    if (publicUrl) {
      // Update the form field with the uploaded file URL
      const form = document.querySelector("form") as HTMLFormElement;
      if (form) {
        const input = form.querySelector(
          `[name="${field}"]`
        ) as HTMLInputElement;
        if (input) {
          input.value = publicUrl;
        }
      }
    }
    setUploadingType(null);

    // Reset the file input
    event.target.value = "";
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const eventData = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      event_date: formData.get("event_date") as string,
      location: formData.get("location") as string,
      image_url: formData.get("image_url") as string,
      video_url: formData.get("video_url") as string,
      poster_image: formData.get("poster_image") as string,
      event_type: formData.get("event_type") as string,
      price: parseFloat(formData.get("price") as string) || 0,
      original_price: parseFloat(formData.get("original_price") as string) || 0,
      included_items: includedItems,
      is_featured: formData.get("is_featured") === "on",
      spots_left: parseInt(formData.get("spots_left") as string) || 0,
      registration_link: formData.get("registration_link") as string,
      use_external_registration:
        formData.get("use_external_registration") === "on",
      updated_at: new Date().toISOString(),
    };

    if (editingEvent) {
      const { error } = await supabase
        .from("events")
        .update(eventData)
        .eq("id", editingEvent.id);

      if (!error) {
        setEditingEvent(null);
        setShowForm(false);
        setIncludedItems([]);
        fetchEvents();
      }
    } else {
      const { error } = await supabase.from("events").insert([
        {
          ...eventData,
          created_at: new Date().toISOString(),
        },
      ]);

      if (!error) {
        setShowForm(false);
        setIncludedItems([]);
        fetchEvents();
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this event?")) {
      const { error } = await supabase.from("events").delete().eq("id", id);

      if (!error) {
        fetchEvents();
      }
    }
  };

  const formatEventDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }),
      time: date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }),
      full: date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        weekday: "long",
      }),
      timeRange: date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }),
    };
  };

  const isUpcoming = (eventDate: string) => {
    return new Date(eventDate) >= new Date();
  };

  const addIncludedItem = (item: string) => {
    if (item && !includedItems.includes(item)) {
      setIncludedItems([...includedItems, item]);
    }
  };

  const removeIncludedItem = (itemToRemove: string) => {
    setIncludedItems(includedItems.filter((item) => item !== itemToRemove));
  };

  const addCustomItem = () => {
    if (customItem.trim() && !includedItems.includes(customItem.trim())) {
      setIncludedItems([...includedItems, customItem.trim()]);
      setCustomItem("");
    }
  };

  const getEventTypeLabel = (eventType: string) => {
    return EVENT_TYPE_LABELS[eventType] || eventType;
  };

  // Check if URL is a YouTube video
  const isYouTubeVideo = (url: string) => {
    return extractYouTubeId(url) !== null;
  };

  // Get YouTube thumbnail from URL
  const getYouTubeThumbnailFromUrl = (url: string) => {
    const videoId = extractYouTubeId(url);
    return videoId ? getYouTubeThumbnail(videoId) : null;
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-slate-gray mb-4">
            Manage Events
          </h1>
          <div className="w-20 h-1 bg-brand-green rounded-full"></div>
        </div>
        <button
          onClick={() => {
            setEditingEvent(null);
            setIncludedItems([]);
            setShowForm(true);
          }}
          className="bg-[#568203] hover:bg-[#568203]/90 text-white px-6 py-3 font-bold rounded-full transition-all duration-300 hover:scale-105 flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>New Event</span>
        </button>
      </div>

      {/* Events Grid - UNCHANGED */}
      {loading ? (
        <CardGridSkeleton count={6} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => {
            const eventDate = formatEventDate(event.event_date);
            const upcoming = isUpcoming(event.event_date);
            const hasExternalRegistration =
              event.use_external_registration && event.registration_link;
            const isYouTube =
              event.video_url && isYouTubeVideo(event.video_url);
            const youtubeThumbnail = isYouTube
              ? getYouTubeThumbnailFromUrl(event.video_url)
              : null;

            return (
              <div
                key={event.id}
                className="group p-6 bg-white border-2 border-brand-green/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Event Image/Video - Updated to handle YouTube */}
                {event.video_url && isYouTube ? (
                  <div className="relative overflow-hidden rounded-xl mb-4">
                    <div className="w-full h-48 bg-gray-200 relative">
                      {youtubeThumbnail ? (
                        <img
                          src={youtubeThumbnail}
                          alt={event.title}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                          <Youtube className="h-12 w-12 text-red-600" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <div className="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition-colors">
                          <Youtube className="h-6 w-6" />
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-3 right-3 flex flex-col gap-2">
                      {hasExternalRegistration && (
                        <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                          <ExternalLink className="h-3 w-3" />
                          External Registration
                        </span>
                      )}
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          upcoming
                            ? "bg-brand-green/20 text-brand-green"
                            : "bg-slate-gray/20 text-slate-gray"
                        }`}
                      >
                        {upcoming ? "Upcoming" : "Past"}
                      </span>
                      {upcoming && event.spots_left > 0 && (
                        <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {event.spots_left} spots left
                        </span>
                      )}
                    </div>
                    {event.is_featured && (
                      <div className="absolute top-3 left-3 bg-brand-green text-white px-2 py-1 rounded-full text-xs font-bold">
                        FEATURED
                      </div>
                    )}
                  </div>
                ) : event.video_url ? (
                  // Keep existing video display for non-YouTube videos
                  <div className="relative overflow-hidden rounded-xl mb-4">
                    <video
                      src={event.video_url}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      controls
                      poster={event.poster_image || event.image_url}
                      preload="metadata"
                    >
                      Your browser does not support the video tag.
                    </video>
                    <div className="absolute top-3 right-3 flex flex-col gap-2">
                      {hasExternalRegistration && (
                        <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                          <ExternalLink className="h-3 w-3" />
                          External Registration
                        </span>
                      )}
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          upcoming
                            ? "bg-brand-green/20 text-brand-green"
                            : "bg-slate-gray/20 text-slate-gray"
                        }`}
                      >
                        {upcoming ? "Upcoming" : "Past"}
                      </span>
                      {upcoming && event.spots_left > 0 && (
                        <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {event.spots_left} spots left
                        </span>
                      )}
                    </div>
                    {event.is_featured && (
                      <div className="absolute top-3 left-3 bg-brand-green text-white px-2 py-1 rounded-full text-xs font-bold">
                        FEATURED
                      </div>
                    )}
                  </div>
                ) : event.image_url ? (
                  <div className="relative overflow-hidden rounded-xl mb-4">
                    <img
                      src={event.image_url}
                      alt={event.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 flex flex-col gap-2">
                      {hasExternalRegistration && (
                        <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                          <ExternalLink className="h-3 w-3" />
                          External Registration
                        </span>
                      )}
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          upcoming
                            ? "bg-brand-green/20 text-brand-green"
                            : "bg-slate-gray/20 text-slate-gray"
                        }`}
                      >
                        {upcoming ? "Upcoming" : "Past"}
                      </span>
                      {upcoming && event.spots_left > 0 && (
                        <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {event.spots_left} spots left
                        </span>
                      )}
                    </div>
                    {event.is_featured && (
                      <div className="absolute top-3 left-3 bg-brand-green text-white px-2 py-1 rounded-full text-xs font-bold">
                        FEATURED
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="relative h-48 bg-brand-green/10 rounded-xl mb-4 flex items-center justify-center">
                    <div className="text-slate-gray/40">No media</div>
                    <div className="absolute top-3 right-3 flex flex-col gap-2">
                      {hasExternalRegistration && (
                        <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                          <ExternalLink className="h-3 w-3" />
                          External Registration
                        </span>
                      )}
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          upcoming
                            ? "bg-brand-green/20 text-brand-green"
                            : "bg-slate-gray/20 text-slate-gray"
                        }`}
                      >
                        {upcoming ? "Upcoming" : "Past"}
                      </span>
                      {upcoming && event.spots_left > 0 && (
                        <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {event.spots_left} spots left
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Event Type */}
                <div className="mb-2">
                  <span className="bg-brand-green/10 text-brand-green px-3 py-1 rounded-full text-xs font-medium">
                    {getEventTypeLabel(event.event_type)}
                  </span>
                </div>

                {/* Event Title */}
                <h3 className="font-serif font-bold text-xl text-slate-gray mb-3 line-clamp-2">
                  {event.title}
                </h3>

                {/* Event Description */}
                <p className="text-slate-gray/80 mb-4 line-clamp-2 text-sm">
                  {event.description}
                </p>

                {/* Event Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-slate-gray/70">
                    <Calendar className="h-4 w-4 text-brand-green flex-shrink-0" />
                    <span className="text-sm">{eventDate.full}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-gray/70">
                    <Clock className="h-4 w-4 text-brand-green flex-shrink-0" />
                    <span className="text-sm">{eventDate.time}</span>
                  </div>
                  {event.location && (
                    <div className="flex items-center space-x-2 text-slate-gray/70">
                      <MapPin className="h-4 w-4 text-brand-green flex-shrink-0" />
                      <span className="text-sm line-clamp-1">
                        {event.location}
                      </span>
                    </div>
                  )}
                </div>

                {/* Spots Left - Only show for upcoming events */}
                {upcoming && event.spots_left > 0 && (
                  <div className="mb-3 p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-blue-700 font-medium">
                        Spots Available
                      </span>
                      <span className="text-blue-900 font-bold">
                        {event.spots_left} left
                      </span>
                    </div>
                  </div>
                )}

                {/* Included Items Preview */}
                {event.included_items && event.included_items.length > 0 && (
                  <div className="mb-4">
                    <div className="text-xs text-slate-gray/60 mb-2">
                      Includes:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {event.included_items.slice(0, 3).map((item, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-1 bg-brand-green/5 text-brand-green px-2 py-1 rounded text-xs"
                        >
                          <CheckCircle className="h-3 w-3" />
                          {item}
                        </span>
                      ))}
                      {event.included_items.length > 3 && (
                        <span className="text-xs text-slate-gray/60">
                          +{event.included_items.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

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
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setEditingEvent(event);
                      setIncludedItems(event.included_items || []);
                      setShowForm(true);
                    }}
                    className="flex-1 bg-brand-green/10 text-brand-green hover:bg-brand-green/20 px-4 py-2 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
                  >
                    <Edit className="h-4 w-4" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(event.id)}
                    className="flex-1 bg-red-100 text-red-600 hover:bg-red-200 px-4 py-2 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {events.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-slate-gray/60 text-lg mb-4">
            No events yet. Create your first event!
          </div>
        </div>
      )}

      {/* Event Form Modal - Updated with YouTube URL instead of video upload */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
              {editingEvent ? "Edit Event" : "Create New Event"}
            </h2>

            {/* Hidden file inputs */}
            <input
              type="file"
              ref={imageInputRef}
              onChange={(e) => handleFileChange(e, "image_url")}
              accept="image/*"
              className="hidden"
            />
            <input
              type="file"
              ref={posterInputRef}
              onChange={(e) => handleFileChange(e, "poster_image")}
              accept="image/*"
              className="hidden"
            />

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Event Title *
                    </label>
                    <input
                      type="text"
                      name="title"
                      defaultValue={editingEvent?.title}
                      required
                      className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                      placeholder="e.g., Begin Within Workshop"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Event Type *
                    </label>
                    <select
                      name="event_type"
                      defaultValue={editingEvent?.event_type || ""}
                      required
                      className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                    >
                      <option value="">Select event type</option>
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {getEventTypeLabel(type)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Event Date & Time *
                    </label>
                    <input
                      type="datetime-local"
                      name="event_date"
                      defaultValue={
                        editingEvent?.event_date
                          ? new Date(editingEvent.event_date)
                              .toISOString()
                              .slice(0, 16)
                          : ""
                      }
                      required
                      className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Location *
                    </label>
                    <input
                      type="text"
                      name="location"
                      defaultValue={editingEvent?.location}
                      required
                      className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                      placeholder="e.g., Online via Zoom"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  {/* YouTube Video URL - REPLACED video upload */}
                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      YouTube Video URL
                    </label>
                    <input
                      type="url"
                      name="video_url"
                      defaultValue={editingEvent?.video_url}
                      className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                      placeholder="https://youtube.com/watch?v=..."
                    />
                    <p className="text-xs text-slate-gray/60 mt-1">
                      Paste a YouTube URL (e.g., youtube.com/watch?v=... or
                      youtu.be/...)
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Poster Image URL
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        name="poster_image"
                        defaultValue={editingEvent?.poster_image}
                        className="flex-1 px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                        placeholder="https://example.com/poster.jpg"
                      />
                      <button
                        type="button"
                        onClick={() => handleFileUploadClick("poster")}
                        disabled={uploading && uploadingType === "poster"}
                        className="px-4 py-3 bg-purple-500 text-white rounded-xl hover:bg-purple-600 transition-colors duration-300 flex items-center gap-2 disabled:opacity-50"
                      >
                        {uploading && uploadingType === "poster" ? (
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        ) : (
                          <ImageIcon className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Event Image URL
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        name="image_url"
                        defaultValue={editingEvent?.image_url}
                        className="flex-1 px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                        placeholder="https://example.com/image.jpg"
                      />
                      <button
                        type="button"
                        onClick={() => handleFileUploadClick("image")}
                        disabled={uploading && uploadingType === "image"}
                        className="px-4 py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors duration-300 flex items-center gap-2 disabled:opacity-50"
                      >
                        {uploading && uploadingType === "image" ? (
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        ) : (
                          <ImageIcon className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div> */}

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-gray mb-2">
                        Price (£)
                      </label>
                      <input
                        type="number"
                        name="price"
                        defaultValue={editingEvent?.price || ""}
                        min="0"
                        step="0.01"
                        className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-gray mb-2">
                        Original Price (£)
                      </label>
                      <input
                        type="number"
                        name="original_price"
                        defaultValue={editingEvent?.original_price || ""}
                        min="0"
                        step="0.01"
                        className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                        placeholder="0.00"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Spots Available
                    </label>
                    <input
                      type="number"
                      name="spots_left"
                      defaultValue={editingEvent?.spots_left || 0}
                      min="0"
                      className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                      placeholder="0"
                    />
                  </div>

                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      name="is_featured"
                      defaultChecked={editingEvent?.is_featured}
                      className="w-4 h-4 text-brand-green border-2 border-brand-green/20 rounded focus:ring-brand-green/20"
                    />
                    <label className="text-sm font-medium text-slate-gray">
                      Featured Event
                    </label>
                  </div>
                </div>
              </div>

              {/* External Registration Section - UNCHANGED */}
              <div className="border-t border-brand-green/20 pt-6">
                <h3 className="font-serif font-bold text-lg text-slate-gray mb-4 flex items-center gap-2">
                  <Link className="h-5 w-5 text-brand-green" />
                  Registration Settings
                </h3>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      name="use_external_registration"
                      defaultChecked={editingEvent?.use_external_registration}
                      className="w-4 h-4 text-brand-green border-2 border-brand-green/20 rounded focus:ring-brand-green/20"
                      id="use-external-registration"
                    />
                    <label
                      htmlFor="use-external-registration"
                      className="text-sm font-medium text-slate-gray"
                    >
                      Use external registration link (e.g., Eventbrite)
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      External Registration Link
                    </label>
                    <input
                      type="url"
                      name="registration_link"
                      defaultValue={editingEvent?.registration_link || ""}
                      className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                      placeholder="https://eventbrite.com/e/your-event..."
                    />
                    <p className="text-xs text-slate-gray/60 mt-1">
                      Users will be redirected to this external link when they
                      click "Register"
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-gray mb-2">
                  Event Description *
                </label>
                <textarea
                  name="description"
                  defaultValue={editingEvent?.description}
                  required
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                  placeholder="Describe the event, what participants will learn, who it's for, etc."
                />
              </div>

              {/* Included Items Section - UNCHANGED */}
              <div>
                <label className="block text-sm font-medium text-slate-gray mb-2">
                  What's Included
                </label>
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {DEFAULT_INCLUDED_ITEMS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => addIncludedItem(item)}
                        disabled={includedItems.includes(item)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-300 ${
                          includedItems.includes(item)
                            ? "bg-brand-green text-white"
                            : "bg-brand-green/10 text-brand-green hover:bg-brand-green/20"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customItem}
                      onChange={(e) => setCustomItem(e.target.value)}
                      placeholder="Add custom item..."
                      className="flex-1 px-4 py-2 border-2 border-brand-green/20 rounded-lg focus:border-brand-green focus:outline-none transition-colors duration-300"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addCustomItem();
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={addCustomItem}
                      className="bg-brand-green text-white px-4 py-2 rounded-lg hover:bg-brand-green/90 transition-colors duration-300"
                    >
                      Add
                    </button>
                  </div>

                  {includedItems.length > 0 && (
                    <div className="border-2 border-brand-green/20 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-slate-gray mb-2">
                        Selected Items:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {includedItems.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1 bg-brand-green/10 text-brand-green px-3 py-1 rounded-full text-sm"
                          >
                            {item}
                            <button
                              type="button"
                              onClick={() => removeIncludedItem(item)}
                              className="text-brand-green hover:text-brand-green/80"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex space-x-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-[#568203] hover:bg-[#568203]/90 text-white py-3 font-bold rounded-xl transition-all duration-300 hover:scale-105"
                >
                  {editingEvent ? "Update Event" : "Create Event"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingEvent(null);
                    setIncludedItems([]);
                  }}
                  className="flex-1 bg-slate-gray/10 text-slate-gray hover:bg-slate-gray/20 py-3 font-bold rounded-xl transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
