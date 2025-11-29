import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowRight } from "lucide-react"

interface Event {
  id: string
  title: string
  description: string
  event_date: string
  location: string
  image_url: string
  video_url: string
  poster_image: string
  event_type: string
  price: number
  original_price: number
  included_items: string[]
  is_featured: boolean
  created_at: string
}

interface EventCardProps {
  event: Event
}

export function EventCard({ event }: EventCardProps) {
  const formatEventDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <Card className="group p-6 sm:p-8 bg-white border-2 border-brand-green/20 shadow-xl sm:shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 transform-gpu rounded-2xl sm:rounded-3xl relative overflow-hidden max-w-2xl w-full">
      {event.is_featured && (
        <div className="absolute top-0 right-0 bg-brand-green text-white px-4 sm:px-6 py-1 sm:py-2 rounded-bl-xl sm:rounded-bl-2xl font-bold text-xs sm:text-sm">
          FEATURED
        </div>
      )}
      
      <div className="space-y-4 sm:space-y-6">
        {/* Video/Image Section */}
        <div className="relative overflow-hidden rounded-xl sm:rounded-2xl">
          {event.video_url ? (
            <video
              src={event.video_url}
              className="w-full h-48 sm:h-64 object-cover transition-all duration-500 group-hover:scale-110"
              controls
              poster={event.poster_image || event.image_url}
              preload="metadata"
            >
              Your browser does not support the video tag.
            </video>
          ) : event.image_url ? (
            <img
              src={event.image_url}
              alt={event.title}
              className="w-full h-48 sm:h-64 object-cover transition-all duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-48 sm:h-64 bg-brand-green/10 flex items-center justify-center">
              <div className="text-slate-gray/40 text-lg">Event Media</div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        </div>

        {/* Event Type and Date */}
        <div className="flex items-center justify-between text-xs sm:text-sm text-brand-green font-bold">
          <span className="bg-brand-green/10 px-3 sm:px-4 py-1 sm:py-2 rounded-full">
            {event.event_type?.toUpperCase() || 'EVENT'}
          </span>
          <span>{formatEventDate(event.event_date)}</span>
        </div>

        {/* Title */}
        <h3 className="font-serif font-bold text-xl sm:text-2xl md:text-3xl text-slate-gray text-center">
          {event.title}
        </h3>

        {/* Description */}
        <p className="text-sm sm:text-base md:text-lg text-slate-gray/80 leading-relaxed text-center px-2">
          {event.description}
        </p>

        {/* Included Items */}
        {event.included_items && event.included_items.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 text-slate-gray/70">
            {event.included_items.slice(0, 3).map((item, index) => (
              <div key={index} className="flex items-center gap-2 justify-center sm:justify-start">
                <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-brand-green flex-shrink-0" />
                <span className="text-xs sm:text-sm">{item}</span>
              </div>
            ))}
          </div>
        )}

        {/* Price and Register Button */}
        <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:pt-4">
          {(event.price > 0 || event.original_price > 0) && (
            <div className="text-center">
              {event.price > 0 && (
                <span className="text-2xl sm:text-3xl font-bold text-brand-green">
                  £{event.price}
                </span>
              )}
              {event.original_price > 0 && event.original_price > event.price && (
                <span className="text-slate-gray/60 line-through ml-2">
                  £{event.original_price}
                </span>
              )}
              {(event.original_price > 0 && event.original_price > event.price) && (
                <div className="text-xs sm:text-sm text-slate-gray/60 mt-1">
                  Early bird pricing
                </div>
              )}
            </div>
          )}
          <Button className="bg-[#568203] text-white hover:bg-[#568203]/90 px-8 sm:px-10 py-3 sm:py-4 text-base sm:text-lg font-bold rounded-xl sm:rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-lg w-full sm:w-auto">
            <a className="flex item-center"href={`/contact?event=${event.id}`}>
              Register Now
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </a>
          </Button>
        </div>
      </div>
    </Card>
  )
}