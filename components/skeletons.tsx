// components/skeletons.tsx
export const StatsCardSkeleton = () => (
  <div className="group p-6 bg-white border-2 border-brand-green/20 rounded-2xl shadow-lg animate-pulse">
    <div className="inline-flex p-3 rounded-xl bg-gray-200 mb-4">
      <div className="h-6 w-6 bg-gray-300 rounded"></div>
    </div>
    <div className="h-6 w-24 bg-gray-200 rounded mb-2"></div>
    <div className="h-8 w-12 bg-gray-200 rounded mb-4"></div>
    <div className="h-4 w-16 bg-gray-200 rounded"></div>
  </div>
)

export const RecentActivitySkeleton = () => (
  <div className="space-y-4">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="flex items-center justify-between p-4 bg-gray-100 rounded-xl animate-pulse">
        <div className="space-y-2">
          <div className="h-4 w-48 bg-gray-300 rounded"></div>
          <div className="h-3 w-24 bg-gray-200 rounded"></div>
        </div>
        <div className="h-6 w-16 bg-gray-300 rounded-full"></div>
      </div>
    ))}
  </div>
)

export const TableRowSkeleton = ({ columns = 4 }: { columns?: number }) => (
  <div className="animate-pulse">
    {[...Array(5)].map((_, rowIndex) => (
      <div key={rowIndex} className="flex items-center space-x-4 p-4 border-b border-gray-200">
        {[...Array(columns)].map((_, colIndex) => (
          <div
            key={colIndex}
            className={`h-4 bg-gray-200 rounded ${
              colIndex === 0 ? 'w-1/4' : 
              colIndex === columns - 1 ? 'w-20' : 'w-1/5'
            }`}
          ></div>
        ))}
      </div>
    ))}
  </div>
)

export const FormSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    {[...Array(4)].map((_, i) => (
      <div key={i} className="space-y-2">
        <div className="h-4 w-24 bg-gray-200 rounded"></div>
        <div className="h-12 w-full bg-gray-200 rounded-xl"></div>
      </div>
    ))}
    <div className="flex space-x-4 pt-4">
      <div className="h-12 flex-1 bg-gray-200 rounded-xl"></div>
      <div className="h-12 flex-1 bg-gray-200 rounded-xl"></div>
    </div>
  </div>
)

export const CardGridSkeleton = ({ count = 3 }: { count?: number }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {[...Array(count)].map((_, i) => (
      <div key={i} className="group p-6 bg-white border-2 border-brand-green/20 rounded-2xl shadow-lg animate-pulse">
        <div className="w-full h-48 bg-gray-200 rounded-xl mb-4"></div>
        <div className="h-6 w-3/4 bg-gray-200 rounded mb-2"></div>
        <div className="h-4 w-full bg-gray-200 rounded mb-4"></div>
        <div className="h-4 w-2/3 bg-gray-200 rounded mb-6"></div>
        <div className="flex space-x-2">
          <div className="h-10 flex-1 bg-gray-200 rounded-lg"></div>
          <div className="h-10 flex-1 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    ))}
  </div>
)

export const ServicesSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
    {[...Array(3)].map((_, i) => (
      <div
        key={i}
        className="group p-6 sm:p-8 bg-white border-2 border-brand-green/20 rounded-xl sm:rounded-2xl shadow-lg animate-pulse"
      >
        <div className="space-y-4 sm:space-y-6">
          <div className="relative overflow-hidden rounded-lg sm:rounded-xl">
            <div className="w-full h-48 sm:h-56 md:h-64 bg-gray-200 rounded-lg sm:rounded-xl"></div>
          </div>
          <div className="h-6 w-3/4 bg-gray-200 rounded mx-auto"></div>
          <div className="space-y-2">
            <div className="h-4 w-full bg-gray-200 rounded"></div>
            <div className="h-4 w-2/3 bg-gray-200 rounded mx-auto"></div>
          </div>
          <div className="h-12 w-full bg-gray-200 rounded-lg sm:rounded-xl"></div>
        </div>
      </div>
    ))}
  </div>
)

export const EventCardSkeleton = () => (
  <div className="group p-6 sm:p-8 bg-white border-2 border-brand-green/20 shadow-xl sm:shadow-2xl rounded-2xl sm:rounded-3xl relative overflow-hidden max-w-2xl w-full mx-auto animate-pulse">
    <div className="space-y-4 sm:space-y-6">
      {/* Video/Image Skeleton */}
      <div className="relative overflow-hidden rounded-xl sm:rounded-2xl">
        <div className="w-full h-48 sm:h-64 bg-gray-200 rounded-xl sm:rounded-2xl"></div>
      </div>

      {/* Event Type and Date Skeleton */}
      <div className="flex items-center justify-between">
        <div className="h-6 w-20 bg-gray-200 rounded-full"></div>
        <div className="h-4 w-24 bg-gray-200 rounded"></div>
      </div>

      {/* Title Skeleton */}
      <div className="h-8 w-3/4 bg-gray-200 rounded mx-auto"></div>

      {/* Description Skeleton */}
      <div className="space-y-2">
        <div className="h-4 w-full bg-gray-200 rounded"></div>
        <div className="h-4 w-5/6 bg-gray-200 rounded mx-auto"></div>
        <div className="h-4 w-4/6 bg-gray-200 rounded mx-auto"></div>
      </div>

      {/* Included Items Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center gap-2 justify-center sm:justify-start">
            <div className="h-4 w-4 bg-gray-200 rounded-full"></div>
            <div className="h-3 w-16 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>

      {/* Price and Button Skeleton */}
      <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:pt-4">
        <div className="text-center">
          <div className="h-8 w-16 bg-gray-200 rounded mx-auto"></div>
          <div className="h-3 w-20 bg-gray-200 rounded mx-auto mt-1"></div>
        </div>
        <div className="h-12 w-full sm:w-48 bg-gray-200 rounded-xl sm:rounded-2xl"></div>
      </div>
    </div>
  </div>
)

export const EventsSkeleton = () => (
  <div className="flex flex-col items-center gap-8">
    {[...Array(1)].map((_, i) => (
      <EventCardSkeleton key={i} />
    ))}
  </div>
)