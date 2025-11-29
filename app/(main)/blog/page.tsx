'use client'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Menu, X, Calendar, Clock, User, ArrowRight, Instagram, Linkedin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  featured_image: string
  published: boolean
  published_at: string | null
  created_at: string
  updated_at: string
  category: string
  author: string
  is_featured: boolean
  read_time_minutes: number
}

interface Category {
  id: string
  name: string
  slug: string
  description: string
  color: string
  is_active: boolean
  created_at: string
}
const POSTS_PER_PAGE = 6

// Skeleton Loader Components
const FeaturedPostSkeleton = () => (
  <div className="mb-16 animate-pulse">
    <div className="h-8 w-48 bg-gray-200 rounded mx-auto mb-8"></div>
    <Card className="overflow-hidden bg-white border-2 border-brand-green/20 rounded-3xl">
      <div className="md:flex">
        <div className="md:w-1/2">
          <div className="w-full h-64 md:h-full bg-gray-200"></div>
        </div>
        <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-6 w-20 bg-gray-200 rounded-full"></div>
            <div className="h-4 w-24 bg-gray-200 rounded"></div>
          </div>
          <div className="h-8 w-3/4 bg-gray-200 rounded mb-4"></div>
          <div className="space-y-2 mb-6">
            <div className="h-4 w-full bg-gray-200 rounded"></div>
            <div className="h-4 w-5/6 bg-gray-200 rounded"></div>
            <div className="h-4 w-4/6 bg-gray-200 rounded"></div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-4 w-16 bg-gray-200 rounded"></div>
              <div className="h-4 w-20 bg-gray-200 rounded"></div>
            </div>
            <div className="h-12 w-32 bg-gray-200 rounded-xl"></div>
          </div>
        </div>
      </div>
    </Card>
  </div>
)

const BlogPostCardSkeleton = () => (
  <Card className="group overflow-hidden bg-white border border-brand-green/10 rounded-2xl animate-pulse">
    <div className="relative overflow-hidden">
      <div className="w-full h-48 bg-gray-200"></div>
      <div className="absolute top-4 left-4 h-6 w-20 bg-gray-300 rounded-full"></div>
    </div>
    <div className="p-6 space-y-4">
      <div className="flex items-center gap-4">
        <div className="h-3 w-16 bg-gray-200 rounded"></div>
        <div className="h-3 w-12 bg-gray-200 rounded"></div>
      </div>
      <div className="h-6 w-3/4 bg-gray-200 rounded"></div>
      <div className="space-y-2">
        <div className="h-4 w-full bg-gray-200 rounded"></div>
        <div className="h-4 w-5/6 bg-gray-200 rounded"></div>
      </div>
      <div className="flex items-center justify-between pt-2">
        <div className="h-4 w-16 bg-gray-200 rounded"></div>
        <div className="h-8 w-24 bg-gray-200 rounded-lg"></div>
      </div>
    </div>
  </Card>
)

const BlogGridSkeleton = () => (
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    {[...Array(6)].map((_, index) => (
      <BlogPostCardSkeleton key={index} />
    ))}
  </div>
)

const CategoryFilterSkeleton = () => (
  <div className="flex flex-wrap justify-center gap-3 animate-pulse">
    {[...Array(8)].map((_, index) => (
      <div key={index} className="h-12 w-24 bg-gray-200 rounded-full"></div>
    ))}
  </div>
)

export default function BlogPage() {
   const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)
  const [hasMorePosts, setHasMorePosts] = useState(true)
  const [totalPosts, setTotalPosts] = useState(0)
  const supabase = createClient()



useEffect(() => {
    fetchCategories()
    fetchBlogPosts()
  }, [selectedCategory])

  const fetchBlogPosts = async (page = 1, loadMore = false) => {
    try {
      if (loadMore) {
        setLoadingMore(true)
      } else {
        setLoading(true)
      }

      const from = (page - 1) * POSTS_PER_PAGE
      const to = from + POSTS_PER_PAGE - 1

      // First, get the total count for the current filter
      let countQuery = supabase
        .from('blog_posts')
        .select('*', { count: 'exact', head: true })
        .eq('published', true)

      if (selectedCategory !== "All") {
        countQuery = countQuery.eq('category', selectedCategory)
      }

      const { count } = await countQuery

      setTotalPosts(count || 0)

      // Then fetch the posts for the current page
      let query = supabase
        .from('blog_posts')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false })
        .range(from, to)

      if (selectedCategory !== "All") {
        query = query.eq('category', selectedCategory)
      }

      const { data, error } = await query

      if (!error) {
        if (loadMore) {
          setBlogPosts(prev => [...prev, ...(data || [])])
        } else {
          setBlogPosts(data || [])
        }
        
        // Check if there are more posts to load
        const totalLoaded = loadMore ? blogPosts.length + (data?.length || 0) : (data?.length || 0)
        setHasMorePosts(totalLoaded < (count || 0))
      }
    } catch (error) {
      console.error('Error fetching blog posts:', error)
    } finally {
      setLoading(false)
      setLoadingMore(false)
    }
  }

   const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('is_active', true)
        .order('name', { ascending: true })

      if (!error) {
        // Add "All" category at the beginning
        const allCategories = [
          { id: 'all', name: 'All', slug: 'all', description: 'All blog posts', color: 'brand-green', is_active: true, created_at: new Date().toISOString() },
          ...(data || [])
        ]
        setCategories(allCategories)
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const handleLoadMore = () => {
    const nextPage = currentPage + 1
    setCurrentPage(nextPage)
    fetchBlogPosts(nextPage, true)
  }

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    setCurrentPage(1)
    setBlogPosts([])
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const filteredPosts = blogPosts
  const featuredPost = filteredPosts.find((post) => post.is_featured)
  const regularPosts = filteredPosts.filter((post) => !post.is_featured)

  return (
    <div className="min-h-screen bg-white">
   

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-brand-green/5 via-white to-brand-gold/5">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="font-serif font-bold text-4xl sm:text-5xl md:text-6xl text-slate-gray mb-6">
            Parenting <span className="text-brand-green">Insights</span> & Tips
          </h1>
          <div className="w-24 h-1 bg-brand-green rounded-full mx-auto mb-6"></div>
          <p className="text-lg sm:text-xl text-slate-gray/80 max-w-3xl mx-auto leading-relaxed">
            Practical advice, expert insights, and strategies to support you on your parenting journey.
          </p>
        </div>
      </section>

     {/* Category Filter */}
  <section className="py-8 px-4 bg-white border-b border-brand-green/10">
    <div className="max-w-6xl mx-auto">
      {loading ? (
        <CategoryFilterSkeleton />
      ) : (
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryChange(category.name)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.name
                  ? "bg-brand-green text-white shadow-lg"
                  : "bg-brand-green/10 text-slate-gray hover:bg-brand-green/20"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      )}
    </div>
  </section>

      {/* Blog Posts */}
      <section className="py-16 px-4 bg-soft-white">
        <div className="max-w-6xl mx-auto">
          {/* Featured Post */}
          {loading ? (
            <FeaturedPostSkeleton />
          ) : featuredPost ? (
            <div className="mb-16">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-8 text-center">Featured Article</h2>
              <Card className="group overflow-hidden bg-white border-2 border-brand-green/20 shadow-2xl hover:shadow-3xl transition-all duration-500 rounded-3xl">
                <div className="md:flex">
                  <div className="md:w-1/2 relative overflow-hidden">
                    {featuredPost.featured_image ? (
                      <img
                        src={featuredPost.featured_image}
                        alt={featuredPost.title}
                        className="w-full h-64 md:h-full object-cover transition-all duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-64 md:h-full bg-brand-green/10 flex items-center justify-center">
                        <div className="text-slate-gray/40 text-lg">No image</div>
                      </div>
                    )}
                    <div className="absolute top-4 left-4 bg-brand-green text-white px-4 py-2 rounded-full font-bold text-sm">
                      FEATURED
                    </div>
                  </div>
                  <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-4 text-sm text-brand-green font-medium mb-4">
                      <span className="bg-brand-green/10 px-3 py-1 rounded-full">
                        {featuredPost?.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {formatDate(featuredPost.created_at)}
                      </div>
                    </div>
                    <h3 className="font-serif font-bold text-2xl md:text-3xl text-slate-gray mb-4">
                      {featuredPost?.title}
                    </h3>
                    <p className="text-slate-gray/80 text-lg leading-relaxed mb-6">
                      {featuredPost?.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-slate-gray/60">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          {featuredPost?.author}
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          {featuredPost?.read_time_minutes} min read
                        </div>
                      </div>
                      <Button className="bg-[#568203] hover:bg-[#568203]/90 text-white px-6 py-3 font-bold rounded-xl transition-all duration-300 hover:scale-105">
                        <a href={`/blog/${featuredPost.slug}`}>
                          Read More
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ) : null}

          {/* Regular Posts Grid */}
          {loading && blogPosts.length === 0 ? (
            <BlogGridSkeleton />
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {regularPosts.map((post) => (
                  <Card
                    key={post.id}
                    className="group overflow-hidden bg-white border border-brand-green/10 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 rounded-2xl"
                  >
                    <div className="relative overflow-hidden">
                      {post.featured_image ? (
                        <img
                          src={post.featured_image}
                          alt={post.title}
                          className="w-full h-48 object-cover transition-all duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-48 bg-brand-green/10 flex items-center justify-center">
                          <div className="text-slate-gray/40">No image</div>
                        </div>
                      )}
                      <div className="absolute top-4 left-4 bg-brand-green/90 text-white px-3 py-1 rounded-full text-xs font-medium">
                        {post.category}
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <div className="flex items-center gap-4 text-xs text-slate-gray/60">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(post.updated_at)}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {post.read_time_minutes} min read
                        </div>
                      </div>
                      <h3 className="font-serif font-bold text-xl text-slate-gray group-hover:text-brand-green transition-colors duration-300">
                        {post.title}
                      </h3>
                      <p className="text-slate-gray/80 leading-relaxed">{post.excerpt}</p>
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-2 text-sm text-slate-gray/60">
                          <User className="h-4 w-4" />
                          {post.author}
                        </div>
                        <Button
                          size="sm"
                          className="bg-[#568203] hover:bg-[#568203]/90 text-white px-4 py-2 font-medium rounded-lg transition-all duration-300 hover:scale-105"
                        >
                          <a href={`/blog/${post.slug}`}>
                            Read More
                          </a>
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Skeleton for loading more posts */}
              {loadingMore && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                  {[...Array(3)].map((_, index) => (
                    <BlogPostCardSkeleton key={index} />
                  ))}
                </div>
              )}

              {/* Load More Button */}
              {hasMorePosts && (
                <div className="text-center mt-12">
                  <Button 
                    onClick={handleLoadMore}
                    disabled={loadingMore}
                    className="bg-brand-green/10 text-brand-green hover:bg-brand-green hover:text-white px-8 py-4 font-bold rounded-xl transition-all duration-300 hover:scale-105 border-2 border-brand-green disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loadingMore ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-brand-green/30 border-t-brand-green rounded-full animate-spin"></div>
                        Loading...
                      </span>
                    ) : (
                      'Load More Articles'
                    )}
                  </Button>
                </div>
              )}

              {/* No More Posts Message */}
              {!hasMorePosts && blogPosts.length > 0 && (
                <div className="text-center mt-12">
                  <p className="text-slate-gray/60 text-lg">
                    You've reached the end! No more articles available.
                  </p>
                </div>
              )}

              {/* No Posts Message */}
              {blogPosts.length === 0 && !loading && (
                <div className="text-center py-12">
                  <p className="text-slate-gray/60 text-lg">
                    {selectedCategory === "All" 
                      ? "No blog posts yet. Check back soon!" 
                      : `No posts found in ${selectedCategory}.`}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 px-4 bg-gradient-to-br from-brand-green/5 via-white to-brand-gold/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-slate-gray mb-6">Stay Connected</h2>
          <p className="text-lg text-slate-gray/80 mb-8 max-w-2xl mx-auto">
            Get the latest parenting insights, tips, and resources delivered straight to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-xl border border-brand-green/20 focus:border-brand-green focus:outline-none text-slate-gray"
            />
            <Button className="bg-[#568203] hover:bg-[#568203]/90 text-white px-8 py-4 font-bold rounded-xl transition-all duration-300 hover:scale-105">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

     
    </div>
  )
}