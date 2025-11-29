// app/admin/courses/page.tsx
"use client";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Plus,
  Edit,
  Trash2,
  Upload,
  X,
  Clock,
  Users,
  Star,
} from "lucide-react";
import { CardGridSkeleton } from "@/components/skeletons";
import { useImageUpload } from "@/hooks/useImageUpload";

interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  format: string;
  price: number;
  original_price: number | null;
  image_url: string;
  features: string[];
  popular: boolean;
  accent_color: string;
  course_slug: string;
  published: boolean;
  created_at: string;
}

export default function CoursesManagement() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const { uploading, handleImageUpload } = useImageUpload();
  const supabase = createClient();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) {
      setCourses(data || []);
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const features =
      formData
        .get("features")
        ?.toString()
        .split("\n")
        .filter((f) => f.trim() !== "") || [];

    const courseData = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      duration: formData.get("duration") as string,
      format: formData.get("format") as string,
      price: parseFloat(formData.get("price") as string),
      original_price: formData.get("original_price")
        ? parseFloat(formData.get("original_price") as string)
        : null,
      image_url: formData.get("image_url") as string,
      features: features,
      popular: formData.get("popular") === "on",
      accent_color: formData.get("accent_color") as string,
      course_slug: formData.get("course_slug") as string,
      published: formData.get("published") === "on",
      updated_at: new Date().toISOString(),
    };

    try {
      if (editingCourse) {
        const { error } = await supabase
          .from("courses")
          .update(courseData)
          .eq("id", editingCourse.id);

        if (!error) {
          setEditingCourse(null);
          setShowForm(false);
          fetchCourses();
        }
      } else {
        const { error } = await supabase.from("courses").insert([courseData]);

        if (!error) {
          setShowForm(false);
          fetchCourses();
        }
      }
    } catch (error) {
      console.error("Error saving course:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this course?")) {
      const { error } = await supabase.from("courses").delete().eq("id", id);

      if (!error) {
        fetchCourses();
      }
    }
  };

  const togglePublish = async (course: Course) => {
    const { error } = await supabase
      .from("courses")
      .update({ published: !course.published })
      .eq("id", course.id);

    if (!error) {
      fetchCourses();
    }
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
  };

  const accentColors = [
    "bg-brand-green/10 border-brand-green/20",
    "bg-brand-gold/10 border-brand-gold/20",
    "bg-brand-green/15 border-brand-green/25",
    "bg-brand-gold/15 border-brand-gold/25",
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-slate-gray mb-4">
            Manage Courses
          </h1>
          <div className="w-20 h-1 bg-brand-green rounded-full"></div>
        </div>
        <button
          onClick={() => {
            setEditingCourse(null);
            setShowForm(true);
          }}
          className="bg-[#568203] hover:bg-[#568203]/90 text-white px-6 py-3 font-bold rounded-full transition-all duration-300 hover:scale-105 flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Add Course</span>
        </button>
      </div>

      {/* Courses Grid */}
      {loading ? (
        <CardGridSkeleton count={6} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className={`group p-6 bg-white border-2 ${course.accent_color} rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2`}
            >
              {/* Course Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-serif font-bold text-xl text-slate-gray mb-2">
                    {course.title}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-slate-gray/60">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{course.format}</span>
                    </div>
                  </div>
                </div>
                {course.popular && (
                  <div className="bg-brand-green text-white px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                    <Star className="h-3 w-3" />
                    <span>POPULAR</span>
                  </div>
                )}
              </div>

              {/* Course Image */}
              {course.image_url && (
                <img
                  src={course.image_url}
                  alt={course.title}
                  className="w-full h-48 object-cover rounded-xl mb-4 group-hover:scale-105 transition-transform duration-300"
                />
              )}

              {/* Course Description */}
              <p className="text-slate-gray/80 mb-4 line-clamp-3">
                {course.description}
              </p>

              {/* Course Features */}
              <div className="mb-4">
                <h4 className="font-semibold text-slate-gray text-sm mb-2">
                  Includes:
                </h4>
                <ul className="text-slate-gray/60 text-sm space-y-1">
                  {course.features.slice(0, 3).map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-brand-green rounded-full"></div>
                      <span className="line-clamp-1">{feature}</span>
                    </li>
                  ))}
                  {course.features.length > 3 && (
                    <li className="text-slate-gray/40 text-xs">
                      +{course.features.length - 3} more features
                    </li>
                  )}
                </ul>
              </div>

              {/* Price and Actions */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xl font-bold text-slate-gray">
                      £{course.price}
                    </span>
                    {course.original_price && (
                      <span className="text-slate-gray/60 line-through text-sm">
                        £{course.original_price}
                      </span>
                    )}
                  </div>
                  <div
                    className={`text-xs font-medium ${course.published ? "text-brand-green" : "text-slate-gray/60"}`}
                  >
                    {course.published ? "Published" : "Draft"}
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => togglePublish(course)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors duration-300 ${
                      course.published
                        ? "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        : "bg-brand-green/10 text-brand-green hover:bg-brand-green/20"
                    }`}
                  >
                    {course.published ? "Unpublish" : "Publish"}
                  </button>
                  <button
                    onClick={() => {
                      setEditingCourse(course);
                      setShowForm(true);
                    }}
                    className="bg-brand-green/10 text-brand-green hover:bg-brand-green/20 px-3 py-2 rounded-lg transition-colors duration-300 flex items-center space-x-1"
                  >
                    <Edit className="h-4 w-4" />
                    <span className="text-xs">Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(course.id)}
                    className="bg-red-100 text-red-600 hover:bg-red-200 px-3 py-2 rounded-lg transition-colors duration-300 flex items-center space-x-1"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="text-xs">Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {courses.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-slate-gray/60 text-lg mb-4">
            No courses yet. Create your first one!
          </div>
        </div>
      )}

      {/* Course Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
              {editingCourse ? "Edit Course" : "Add New Course"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Title */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-gray mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    defaultValue={editingCourse?.title}
                    required
                    onChange={(e) => {
                      if (!editingCourse?.course_slug) {
                        const slugInput = document.querySelector(
                          'input[name="course_slug"]'
                        ) as HTMLInputElement;
                        if (slugInput) {
                          slugInput.value = generateSlug(e.target.value);
                        }
                      }
                    }}
                    className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                    placeholder="e.g., From Bump To Beyond"
                  />
                </div>

                {/* Course Slug */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-gray mb-2">
                    Course Slug *
                  </label>
                  <input
                    type="text"
                    name="course_slug"
                    defaultValue={editingCourse?.course_slug}
                    required
                    className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                    placeholder="e.g., bump-to-beyond"
                  />
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-medium text-slate-gray mb-2">
                    Duration *
                  </label>
                  <input
                    type="text"
                    name="duration"
                    defaultValue={editingCourse?.duration}
                    required
                    className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                    placeholder="e.g., 6 weeks"
                  />
                </div>

                {/* Format */}
                <div>
                  <label className="block text-sm font-medium text-slate-gray mb-2">
                    Format *
                  </label>
                  <input
                    type="text"
                    name="format"
                    defaultValue={editingCourse?.format}
                    required
                    className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                    placeholder="e.g., Online Group Sessions"
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="block text-sm font-medium text-slate-gray mb-2">
                    Price (£) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    name="price"
                    defaultValue={editingCourse?.price}
                    required
                    className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                    placeholder="e.g., 299"
                  />
                </div>

                {/* Original Price */}
                <div>
                  <label className="block text-sm font-medium text-slate-gray mb-2">
                    Original Price (£)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    name="original_price"
                    defaultValue={editingCourse?.original_price || ""}
                    className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                    placeholder="e.g., 399"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-slate-gray mb-2">
                  Description *
                </label>
                <textarea
                  name="description"
                  defaultValue={editingCourse?.description}
                  required
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                  placeholder="Describe the course and what participants will learn..."
                />
              </div>

              {/* Features */}
              <div>
                <label className="block text-sm font-medium text-slate-gray mb-2">
                  Features (one per line) *
                </label>
                <textarea
                  name="features"
                  defaultValue={editingCourse?.features?.join("\n")}
                  required
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                  placeholder="Weekly 60-minute group sessions&#10;Comprehensive workbook and resources&#10;Private community access"
                />
                <p className="text-slate-gray/60 text-sm mt-2">
                  Enter each feature on a new line
                </p>
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-slate-gray mb-2">
                  Course Image
                </label>

                {/* Image Preview */}
                {editingCourse?.image_url && (
                  <div className="relative mb-3">
                    <img
                      src={editingCourse.image_url}
                      alt="Course preview"
                      className="w-full h-32 object-cover rounded-xl border-2 border-brand-green/20"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCourse({
                          ...editingCourse,
                          image_url: "",
                        });
                      }}
                      className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors duration-300"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                )}

                {/* Image Upload */}
                <div className="border-2 border-dashed border-brand-green/30 rounded-xl p-4 text-center hover:border-brand-green/50 transition-colors duration-300">
                  <Upload className="h-6 w-6 text-brand-green mx-auto mb-2" />
                  <div className="text-slate-gray text-sm mb-2">
                    {uploading
                      ? "Uploading..."
                      : "Click to upload course image"}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const imageUrl = await handleImageUpload(
                          file,
                          "courses"
                        );
                        if (imageUrl) {
                          if (editingCourse) {
                            setEditingCourse({
                              ...editingCourse,
                              image_url: imageUrl,
                            });
                          } else {
                            const imageInput = document.querySelector(
                              'input[name="image_url"]'
                            ) as HTMLInputElement;
                            if (imageInput) {
                              imageInput.value = imageUrl;
                            }
                          }
                        }
                      }
                    }}
                    disabled={uploading}
                    className="hidden"
                    id="course-image-upload"
                  />
                  <label
                    htmlFor="course-image-upload"
                    className="inline-block bg-brand-green/10 text-brand-green hover:bg-brand-green/20 px-3 py-2 rounded-lg transition-colors duration-300 cursor-pointer text-xs font-medium"
                  >
                    Choose File
                  </label>
                </div>
                <input
                  type="hidden"
                  name="image_url"
                  value={editingCourse?.image_url || ""}
                />
              </div>

              {/* Settings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Popular */}
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    name="popular"
                    defaultChecked={editingCourse?.popular}
                    className="w-4 h-4 text-brand-green border-2 border-brand-green/20 rounded focus:ring-brand-green focus:ring-2"
                  />
                  <label className="text-sm font-medium text-slate-gray">
                    Mark as Popular
                  </label>
                </div>

                {/* Published */}
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    name="published"
                    defaultChecked={editingCourse?.published}
                    className="w-4 h-4 text-brand-green border-2 border-brand-green/20 rounded focus:ring-brand-green focus:ring-2"
                  />
                  <label className="text-sm font-medium text-slate-gray">
                    Publish Course
                  </label>
                </div>
              </div>

              {/* Accent Color */}
              <div>
                <label className="block text-sm font-medium text-slate-gray mb-3">
                  Accent Color
                </label>
                <div className="flex space-x-4">
                  {accentColors.map((color) => (
                    <label
                      key={color}
                      className="flex items-center space-x-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="accent_color"
                        value={color}
                        defaultChecked={
                          editingCourse?.accent_color === color ||
                          (!editingCourse && color === accentColors[0])
                        }
                        className="hidden"
                      />
                      <div
                        className={`w-8 h-8 rounded-lg border-2 ${
                          editingCourse?.accent_color === color ||
                          (!editingCourse && color === accentColors[0])
                            ? "ring-2 ring-offset-2 ring-brand-green"
                            : "border-transparent"
                        } ${color}`}
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex space-x-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-[#568203] hover:bg-[#568203]/90 text-white py-3 font-bold rounded-xl transition-all duration-300 hover:scale-105"
                >
                  {editingCourse ? "Update Course" : "Create Course"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingCourse(null);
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
