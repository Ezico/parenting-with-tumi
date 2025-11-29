"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Plus,
  Star,
  User,
  Calendar,
  Clock,
  Upload,
  X,
  Edit,
  Trash2,
} from "lucide-react";
import { CardGridSkeleton } from "@/components/skeletons";
import { useImageUpload } from "@/hooks/useImageUpload";
import { SlugInput } from "@/components/ui/slug-input";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image: string | null;
  category: string;
  author: string;
  is_featured: boolean;
  read_time_minutes: number;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export default function BlogManagement() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const { uploading, handleImageUpload } = useImageUpload();
  const supabase = createClient();
  const [categories, setCategories] = useState<string[]>([]);
  const [slugAvailable, setSlugAvailable] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "",
    author: "Tumi",
    featured_image: "",
    is_featured: false,
    published: false,
  });

  // Calculate read time based on content
  const calculateReadTime = (content: string): number => {
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    return Math.ceil(words / wordsPerMinute);
  };
  // Track if user has manually modified the slug
  const [slugManuallyModified, setSlugManuallyModified] = useState(false);

  useEffect(() => {
    fetchCategories();
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) {
      setPosts(data || []);
    }
    setLoading(false);
  };

  const fetchCategories = async () => {
    const { data, error } = await supabase
      .from("categories")
      .select("name")
      .eq("is_active", true)
      .order("name", { ascending: true });

    if (!error) {
      setCategories(data.map((item) => item.name) || []);
    }
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();
  };

  // Reset form when opening/closing
  useEffect(() => {
    if (showForm && editingPost) {
      // Editing existing post
      setFormData({
        title: editingPost.title,
        slug: editingPost.slug,
        excerpt: editingPost.excerpt,
        content: editingPost.content,
        category: editingPost.category,
        author: editingPost.author,
        featured_image: editingPost.featured_image || "",
        is_featured: editingPost.is_featured,
        published: editingPost.published,
      });
      setSlugManuallyModified(true); // Don't auto-generate when editing
    } else if (showForm && !editingPost) {
      // Creating new post - reset form
      setFormData({
        title: "",
        slug: "",
        excerpt: "",
        content: "",
        category: "",
        author: "Tumi",
        featured_image: "",
        is_featured: false,
        published: false,
      });
      setSlugManuallyModified(false); // Allow auto-generation for new posts
    }
  }, [showForm, editingPost]);

  // Auto-generate slug when title changes (only for new posts and when slug hasn't been manually modified)
  useEffect(() => {
    if (formData.title && !editingPost && !slugManuallyModified) {
      const newSlug = generateSlug(formData.title);
      setFormData((prev) => ({ ...prev, slug: newSlug }));
    }
  }, [formData.title, editingPost, slugManuallyModified]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!slugAvailable && formData.slug) {
      alert("Please choose an available slug before submitting.");
      return;
    }

    const content = formData.content;
    const readTime = calculateReadTime(content);

    const postData = {
      title: formData.title,
      slug: formData.slug,
      excerpt: formData.excerpt,
      content: content,
      featured_image: formData.featured_image,
      category: formData.category,
      author: formData.author,
      is_featured: formData.is_featured,
      read_time_minutes: readTime,
      published: formData.published,
      published_at: formData.published ? new Date().toISOString() : null,
      updated_at: new Date().toISOString(),
    };

    try {
      if (editingPost) {
        const { error } = await supabase
          .from("blog_posts")
          .update(postData)
          .eq("id", editingPost.id);

        if (!error) {
          setEditingPost(null);
          setShowForm(false);
          fetchPosts();
        } else {
          alert("Error updating post: " + error.message);
        }
      } else {
        const { error } = await supabase
          .from("blog_posts")
          .insert([{ ...postData, created_at: new Date().toISOString() }]);

        if (!error) {
          setShowForm(false);
          fetchPosts();
        } else {
          alert("Error creating post: " + error.message);
        }
      }
    } catch (error) {
      console.error("Error saving post:", error);
      alert("An unexpected error occurred");
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Track if user manually modifies the slug
    if (field === "slug" && value !== formData.slug) {
      setSlugManuallyModified(true);
    }
  };

  // Function to manually regenerate slug from title
  const regenerateSlug = () => {
    if (formData.title) {
      const newSlug = generateSlug(formData.title);
      setFormData((prev) => ({ ...prev, slug: newSlug }));
      setSlugManuallyModified(false); // Reset so future title changes will auto-update
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this blog post?")) {
      const { error } = await supabase.from("blog_posts").delete().eq("id", id);

      if (!error) {
        fetchPosts();
      } else {
        alert("Error deleting post: " + error.message);
      }
    }
  };

  const togglePublish = async (post: BlogPost) => {
    const { error } = await supabase
      .from("blog_posts")
      .update({
        published: !post.published,
        published_at: !post.published ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", post.id);

    if (!error) {
      fetchPosts();
    } else {
      alert("Error updating post: " + error.message);
    }
  };

  const toggleFeatured = async (post: BlogPost) => {
    const { error } = await supabase
      .from("blog_posts")
      .update({
        is_featured: !post.is_featured,
        updated_at: new Date().toISOString(),
      })
      .eq("id", post.id);

    if (!error) {
      fetchPosts();
    } else {
      alert("Error updating post: " + error.message);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-slate-gray mb-4">
            Manage Blog Posts
          </h1>
          <div className="w-20 h-1 bg-brand-green rounded-full"></div>
        </div>
        <button
          onClick={() => {
            setEditingPost(null);
            setShowForm(true);
          }}
          className="bg-[#568203] hover:bg-[#568203]/90 text-white px-6 py-3 font-bold rounded-full transition-all duration-300 hover:scale-105 flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>New Post</span>
        </button>
      </div>

      {/* Posts Grid */}
      {loading ? (
        <CardGridSkeleton count={6} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="group p-6 bg-white border-2 border-brand-green/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
            >
              {post.featured_image && (
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <img
                    src={post.featured_image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {post.is_featured && (
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-1 bg-brand-gold/90 text-white rounded-full text-xs font-medium flex items-center space-x-1">
                        <Star className="h-3 w-3" />
                        <span>Featured</span>
                      </span>
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 bg-brand-green/10 text-brand-green rounded-full text-xs font-medium">
                  {post.category}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    post.published
                      ? "bg-brand-green/20 text-brand-green"
                      : "bg-slate-gray/20 text-slate-gray"
                  }`}
                >
                  {post.published ? "Published" : "Draft"}
                </span>
              </div>

              <h3 className="font-serif font-bold text-xl text-slate-gray mb-3 line-clamp-2">
                {post.title}
              </h3>

              <p className="text-slate-gray/80 mb-4 line-clamp-2 text-sm">
                {post.excerpt}
              </p>

              <div className="space-y-2 mb-6">
                <div className="flex items-center justify-between text-xs text-slate-gray/60">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <User className="h-3 w-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>{formatDate(post.created_at)}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>{post.read_time_minutes} min read</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => togglePublish(post)}
                  className={`flex-1 px-3 py-2 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-1 text-xs ${
                    post.published
                      ? "bg-orange-100 text-orange-600 hover:bg-orange-200"
                      : "bg-brand-green/10 text-brand-green hover:bg-brand-green/20"
                  }`}
                >
                  <span>{post.published ? "Unpublish" : "Publish"}</span>
                </button>

                {/* <button
                  onClick={() => toggleFeatured(post)}
                  className={`flex-1 px-3 py-2 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-1 text-xs ${
                    post.is_featured
                      ? 'bg-brand-gold/10 text-brand-gold hover:bg-brand-gold/20'
                      : 'bg-slate-gray/10 text-slate-gray hover:bg-slate-gray/20'
                  }`}
                >
                  <Star className="h-3 w-3" />
                  <span>{post.is_featured ? 'Unfeature' : 'Feature'}</span>
                </button> */}

                <button
                  onClick={() => {
                    setEditingPost(post);
                    setShowForm(true);
                  }}
                  className="flex-1 bg-brand-green/10 text-brand-green hover:bg-brand-green/20 px-3 py-2 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-1 text-xs"
                >
                  <Edit className="h-3 w-3" />
                  <span>Edit</span>
                </button>

                <button
                  onClick={() => handleDelete(post.id)}
                  className="flex-1 bg-red-100 text-red-600 hover:bg-red-200 px-3 py-2 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-1 text-xs"
                >
                  <Trash2 className="h-3 w-3" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {posts.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-slate-gray/60 text-lg mb-4">
            No blog posts yet. Create your first one!
          </div>
        </div>
      )}

      {/* Blog Post Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
              {editingPost ? "Edit Blog Post" : "Create New Blog Post"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Title *
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) =>
                        handleInputChange("title", e.target.value)
                      }
                      required
                      className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                      placeholder="Enter blog post title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Slug *
                    </label>
                    <SlugInput
                      value={formData.slug}
                      onChange={(value) => handleInputChange("slug", value)}
                      table="blog_posts"
                      excludeId={editingPost?.id}
                      onAvailabilityChange={setSlugAvailable}
                      className="border-brand-green/20 focus:border-brand-green"
                      placeholder="blog-post-slug"
                      required
                      showRegenerateButton={!editingPost}
                      onRegenerateRequest={regenerateSlug}
                    />
                    <div className="flex justify-between items-center mt-1">
                      <p className="text-xs text-slate-gray/60">
                        {editingPost
                          ? "Changing the slug will break existing links."
                          : "Slug auto-generates from title. Click the refresh icon to regenerate."}
                      </p>
                      {!editingPost && formData.title && (
                        <button
                          type="button"
                          onClick={regenerateSlug}
                          className="text-xs bg-brand-green/10 text-brand-green hover:bg-brand-green/20 px-2 py-1 rounded transition-colors duration-200"
                        >
                          Regenerate from Title
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) =>
                        handleInputChange("category", e.target.value)
                      }
                      required
                      className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                    >
                      <option value="">Select a category</option>
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Author *
                    </label>
                    <input
                      type="text"
                      value={formData.author}
                      onChange={(e) =>
                        handleInputChange("author", e.target.value)
                      }
                      required
                      className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Excerpt *
                    </label>
                    <textarea
                      value={formData.excerpt}
                      onChange={(e) =>
                        handleInputChange("excerpt", e.target.value)
                      }
                      required
                      rows={3}
                      className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                      placeholder="A brief description of the blog post..."
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={formData.published}
                        onChange={(e) =>
                          handleInputChange("published", e.target.checked)
                        }
                        className="w-4 h-4 text-brand-green border-2 border-brand-green/20 rounded focus:ring-brand-green/20"
                      />
                      <label className="text-sm font-medium text-slate-gray">
                        Publish
                      </label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={formData.is_featured}
                        onChange={(e) =>
                          handleInputChange("is_featured", e.target.checked)
                        }
                        className="w-4 h-4 text-brand-gold border-2 border-brand-gold/20 rounded focus:ring-brand-gold/20"
                      />
                      <label className="text-sm font-medium text-slate-gray">
                        Featured
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Featured Image
                    </label>

                    {formData.featured_image && (
                      <div className="relative mb-3">
                        <img
                          src={formData.featured_image}
                          alt="Featured preview"
                          className="w-full h-32 object-cover rounded-xl border-2 border-brand-green/20"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            handleInputChange("featured_image", "")
                          }
                          className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors duration-300"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    )}

                    <div className="border-2 border-dashed border-brand-green/30 rounded-xl p-4 text-center hover:border-brand-green/50 transition-colors duration-300">
                      <Upload className="h-6 w-6 text-brand-green mx-auto mb-2" />
                      <div className="text-slate-gray text-sm mb-2">
                        {uploading
                          ? "Uploading..."
                          : "Click to upload featured image"}
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const imageUrl = await handleImageUpload(
                              file,
                              "blog"
                            );
                            if (imageUrl) {
                              handleInputChange("featured_image", imageUrl);
                            }
                          }
                        }}
                        disabled={uploading}
                        className="hidden"
                        id="blog-image-upload"
                      />
                      <label
                        htmlFor="blog-image-upload"
                        className="inline-block bg-brand-green/10 text-brand-green hover:bg-brand-green/20 px-3 py-2 rounded-lg transition-colors duration-300 cursor-pointer text-xs font-medium"
                      >
                        Choose File
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-gray mb-2">
                  Content *
                </label>
                <textarea
                  value={formData.content}
                  onChange={(e) => handleInputChange("content", e.target.value)}
                  required
                  rows={12}
                  className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                  placeholder="Write your blog post content here..."
                />
                <div className="text-sm text-slate-gray/60 mt-2">
                  Estimated read time: {calculateReadTime(formData.content)} min
                </div>
              </div>

              <div className="flex space-x-4 pt-4">
                <button
                  type="submit"
                  disabled={!slugAvailable && !!formData.slug}
                  className="flex-1 bg-[#568203] hover:bg-[#568203]/90 text-white py-3 font-bold rounded-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {editingPost ? "Update Post" : "Create Post"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingPost(null);
                    setSlugAvailable(false);
                    setSlugManuallyModified(false);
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
