// app/blog/[slug]/page.tsx
'use client'

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Instagram, Linkedin, ArrowLeft, Calendar, Clock, User, Menu, X, Share2, BookOpen } from "lucide-react"
import { useState, useEffect } from "react"
import { notFound } from "next/navigation"
import { createClient } from '@/lib/supabase/client'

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

interface BlogArticlePageProps {
  params: {
    slug: string
  }
}

export default function BlogArticlePage({ params }: BlogArticlePageProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [post, setPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    fetchBlogPost()
  }, [params.slug])

  const fetchBlogPost = async () => {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', params.slug)
        .eq('published', true)
        .single()

      if (!error && data) {
        setPost(data)
      } else {
        setPost(null)
      }
    } catch (error) {
      console.error('Error fetching blog post:', error)
      setPost(null)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const shareArticle = () => {
    if (navigator.share) {
      navigator.share({
        title: post?.title,
        text: post?.excerpt,
        url: window.location.href,
      })
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-lg text-slate-gray">Loading article...</div>
      </div>
    )
  }

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
    

      {/* Back to Blog */}
      <div className="py-6 px-4 bg-soft-white border-b border-brand-green/10">
        <div className="max-w-4xl mx-auto">
          <a
            href="/blog"
            className="inline-flex items-center text-brand-green hover:text-brand-green/80 transition-colors duration-300 font-medium"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blog
          </a>
        </div>
      </div>

      {/* Article Header */}
      <section className="py-12 px-4 bg-soft-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-4 text-sm text-brand-green font-medium mb-6">
              <span className="bg-brand-green/10 px-4 py-2 rounded-full">{post.category}</span>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {formatDate(post.created_at)}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {post.read_time_minutes} min read
              </div>
            </div>

            <h1 className="font-serif font-bold text-3xl md:text-4xl lg:text-5xl text-slate-gray mb-6 leading-tight">
              {post.title}
            </h1>

            <p className="text-lg text-slate-gray/80 mb-8 max-w-3xl mx-auto leading-relaxed">
              {post.excerpt}
            </p>

            <div className="flex items-center justify-center gap-6 text-sm text-slate-gray/60 mb-8">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                By {post.author}
              </div>
              <button 
                onClick={shareArticle}
                className="flex items-center gap-2 text-brand-green hover:text-brand-green/80 transition-colors duration-300"
              >
                <Share2 className="h-4 w-4" />
                Share Article
              </button>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative overflow-hidden rounded-2xl mb-12 shadow-2xl">
            {post.featured_image ? (
              <img
                src={post.featured_image}
                alt={post.title}
                className="w-full h-64 md:h-96 object-cover"
              />
            ) : (
              <div className="w-full h-64 md:h-96 bg-brand-green/10 flex items-center justify-center">
                <div className="text-slate-gray/40 text-lg">Featured Image</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div
            className="prose prose-lg max-w-none 
              prose-headings:font-serif prose-headings:text-slate-gray 
              prose-p:text-slate-gray/80 prose-p:leading-relaxed prose-p:text-lg
              prose-h2:text-3xl prose-h2:mt-16 prose-h2:mb-8 prose-h2:text-brand-green prose-h2:font-bold
              prose-h3:text-2xl prose-h3:mt-12 prose-h3:mb-6 prose-h3:text-slate-gray prose-h3:font-semibold
              prose-p:mb-8 prose-p:text-justify
              prose-strong:text-brand-green prose-strong:font-semibold
              prose-em:text-slate-gray prose-em:italic
              prose-ul:my-8 prose-li:my-2 prose-li:text-slate-gray/80 prose-li:text-lg
              prose-ol:my-8 prose-ol:text-slate-gray/80
              prose-blockquote:border-l-4 prose-blockquote:border-brand-green prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-slate-gray/70
              first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-brand-green first-letter:float-left first-letter:mr-2 first-letter:mt-1"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </section>

      {/* Author Bio & CTA */}
      <section className="py-16 px-4 bg-gradient-to-br from-brand-green/5 via-white to-brand-gold/5">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12 bg-white border-2 border-brand-green/20 shadow-xl rounded-3xl">
            <div className="text-center">
              <div className="w-20 h-20 bg-brand-green rounded-full flex items-center justify-center mx-auto mb-6">
                <User className="h-10 w-10 text-white" />
              </div>
              <h3 className="font-serif font-bold text-2xl text-slate-gray mb-4">About {post.author}</h3>
              <p className="text-slate-gray/80 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
                {post.author} is a certified parent coach with years of experience helping families build stronger
                connections. Specializing in positive discipline, emotional intelligence, and creating peaceful
                family dynamics, {post.author.split(' ')[0]} brings compassion and expertise to every family's journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/contact">
                  <Button className="bg-[#568203] hover:bg-[#568203]/90 text-white px-8 py-4 font-bold rounded-xl transition-all duration-300 hover:scale-105">
                    <BookOpen className="mr-2 h-5 w-5" />
                    Book a Session
                  </Button>
                </a>
                <a href="/blog">
                  <Button className="bg-brand-green/10 text-brand-green hover:bg-brand-green hover:text-white px-8 py-4 font-bold rounded-xl transition-all duration-300 hover:scale-105 border-2 border-brand-green">
                    Read More Articles
                  </Button>
                </a>
              </div>
            </div>
          </Card>
        </div>
      </section>

  
    </div>
  )
}