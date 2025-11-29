// app/admin/categories/page.tsx
'use client'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Plus, Edit, Trash2, X } from 'lucide-react'

interface Category {
  id: string
  name: string
  slug: string
  description: string
  color: string
  is_active: boolean
  created_at: string
}

const COLOR_OPTIONS = [
  { value: 'brand-green', label: 'Brand Green', class: 'bg-brand-green' },
  { value: 'brand-gold', label: 'Brand Gold', class: 'bg-brand-gold' },
  { value: 'slate-gray', label: 'Slate Gray', class: 'bg-slate-gray' },
]

export default function CategoriesManagement() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const supabase = createClient()

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name', { ascending: true })
    
    if (!error) {
      setCategories(data || [])
    }
    setLoading(false)
  }

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim()
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    
    const categoryData = {
      name: formData.get('name') as string,
      slug: formData.get('slug') as string,
      description: formData.get('description') as string,
      color: formData.get('color') as string,
      is_active: formData.get('is_active') === 'on',
      updated_at: new Date().toISOString(),
    }

    if (editingCategory) {
      const { error } = await supabase
        .from('categories')
        .update(categoryData)
        .eq('id', editingCategory.id)
      
      if (!error) {
        setEditingCategory(null)
        setShowForm(false)
        fetchCategories()
      }
    } else {
      const { error } = await supabase
        .from('categories')
        .insert([categoryData])
      
      if (!error) {
        setShowForm(false)
        fetchCategories()
      }
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this category? This will not delete associated blog posts.')) {
      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id)
      
      if (!error) {
        fetchCategories()
      }
    }
  }

  const toggleActive = async (category: Category) => {
    const { error } = await supabase
      .from('categories')
      .update({
        is_active: !category.is_active,
        updated_at: new Date().toISOString(),
      })
      .eq('id', category.id)
    
    if (!error) {
      fetchCategories()
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-slate-gray mb-4">
            Manage Categories
          </h1>
          <div className="w-20 h-1 bg-brand-green rounded-full"></div>
        </div>
        <button
          onClick={() => {
            setEditingCategory(null)
            setShowForm(true)
          }}
          className="bg-[#568203] hover:bg-[#568203]/90 text-white px-6 py-3 font-bold rounded-full transition-all duration-300 hover:scale-105 flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Add Category</span>
        </button>
      </div>

      {/* Categories List */}
      {loading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="p-4 bg-white border-2 border-brand-green/20 rounded-xl animate-pulse">
              <div className="h-6 w-1/4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 w-1/2 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {categories.map((category) => (
            <div
              key={category.id}
              className="p-6 bg-white border-2 border-brand-green/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-4 h-4 rounded-full ${COLOR_OPTIONS.find(c => c.value === category.color)?.class || 'bg-brand-green'}`}></div>
                  <div>
                    <h3 className="font-serif font-bold text-xl text-slate-gray">
                      {category.name}
                    </h3>
                    <p className="text-slate-gray/60 text-sm">
                      {category.description}
                    </p>
                    <div className="flex items-center space-x-4 mt-2 text-xs text-slate-gray/60">
                      <span>Slug: {category.slug}</span>
                      <span className={`px-2 py-1 rounded-full ${
                        category.is_active 
                          ? 'bg-brand-green/20 text-brand-green' 
                          : 'bg-slate-gray/20 text-slate-gray'
                      }`}>
                        {category.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => toggleActive(category)}
                    className={`px-4 py-2 rounded-lg transition-colors duration-300 flex items-center space-x-2 text-sm ${
                      category.is_active
                        ? 'bg-orange-100 text-orange-600 hover:bg-orange-200'
                        : 'bg-brand-green/10 text-brand-green hover:bg-brand-green/20'
                    }`}
                  >
                    {category.is_active ? 'Deactivate' : 'Activate'}
                  </button>
                  <button
                    onClick={() => {
                      setEditingCategory(category)
                      setShowForm(true)
                    }}
                    className="bg-brand-green/10 text-brand-green hover:bg-brand-green/20 px-4 py-2 rounded-lg transition-colors duration-300 flex items-center space-x-2 text-sm"
                  >
                    <Edit className="h-4 w-4" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(category.id)}
                    className="bg-red-100 text-red-600 hover:bg-red-200 px-4 py-2 rounded-lg transition-colors duration-300 flex items-center space-x-2 text-sm"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {categories.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-slate-gray/60 text-lg mb-4">
            No categories yet. Create your first one!
          </div>
        </div>
      )}

      {/* Category Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
              {editingCategory ? 'Edit Category' : 'Add New Category'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-gray mb-2">
                  Category Name *
                </label>
                <input
                  type="text"
                  name="name"
                  defaultValue={editingCategory?.name}
                  required
                  onChange={(e) => {
                    if (!editingCategory?.slug) {
                      const slugInput = document.querySelector('input[name="slug"]') as HTMLInputElement
                      if (slugInput) {
                        slugInput.value = generateSlug(e.target.value)
                      }
                    }
                  }}
                  className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                  placeholder="e.g., Parenting Tips"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-gray mb-2">
                  Slug *
                </label>
                <input
                  type="text"
                  name="slug"
                  defaultValue={editingCategory?.slug}
                  required
                  className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                  placeholder="e.g., parenting-tips"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-gray mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  defaultValue={editingCategory?.description}
                  rows={3}
                  className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                  placeholder="Describe what this category is about..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-gray mb-2">
                  Color
                </label>
                <select
                  name="color"
                  defaultValue={editingCategory?.color || 'brand-green'}
                  className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                >
                  {COLOR_OPTIONS.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  name="is_active"
                  defaultChecked={editingCategory?.is_active ?? true}
                  className="w-4 h-4 text-brand-green border-2 border-brand-green/20 rounded focus:ring-brand-green/20"
                />
                <label className="text-sm font-medium text-slate-gray">
                  Active Category
                </label>
              </div>

              <div className="flex space-x-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-[#568203] hover:bg-[#568203]/90 text-white py-3 font-bold rounded-xl transition-all duration-300 hover:scale-105"
                >
                  {editingCategory ? 'Update Category' : 'Create Category'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false)
                    setEditingCategory(null)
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
  )
}