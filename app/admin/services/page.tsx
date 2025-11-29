// app/admin/services/page.tsx
"use client";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Plus,
  Edit,
  Trash2,
  Upload,
  X,
  CheckCircle,
  Clock,
  Tag,
  Star,
} from "lucide-react";
import { CardGridSkeleton } from "@/components/skeletons";
import { useImageUpload } from "@/hooks/useImageUpload";
import { formatPrice } from "@/lib/utils/priceFormat";

interface Service {
  id: string;
  title: string;
  description: string;
  image_url: string;
  duration: string;
  price: number;
  session_type: string;
  features: string[];
  popular: boolean;
  accent_color: string;
  created_at: string;
}

const SESSION_TYPES = [
  "one-on-one",
  "family",
  "group",
  "consultation",
  "assessment",
  "workshop",
];

const SESSION_TYPE_LABELS: { [key: string]: string } = {
  "one-on-one": "One-on-One Coaching",
  family: "Family Session",
  group: "Group Session",
  consultation: "Initial Consultation",
  assessment: "Family Assessment",
  workshop: "Workshop",
};

const DEFAULT_FEATURES = [
  "Personalized parenting strategies",
  "Weekly progress check-ins",
  "Resource materials included",
  "Email support between sessions",
  "Customized action plan",
  "Follow-up sessions available",
  "Progress tracking",
  "Community access",
];

const ACCENT_COLORS = [
  "bg-brand-green/10 border-brand-green/20",
  "bg-brand-gold/10 border-brand-gold/20",
  "bg-brand-green/15 border-brand-green/25",
  "bg-brand-gold/15 border-brand-gold/25",
];

export default function ServicesManagement() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [features, setFeatures] = useState<string[]>([]);
  const [customFeature, setCustomFeature] = useState("");
  const { uploading, handleImageUpload } = useImageUpload();
  const supabase = createClient();

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) {
      setServices(data || []);
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const serviceData = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      image_url: formData.get("image_url") as string,
      duration: formData.get("duration") as string,
      price: parseFloat(formData.get("price") as string) || 0,
      session_type: formData.get("session_type") as string,
      features: features,
      popular: formData.get("popular") === "on",
      accent_color: formData.get("accent_color") as string,
      updated_at: new Date().toISOString(),
    };

    if (editingService) {
      const { error } = await supabase
        .from("services")
        .update(serviceData)
        .eq("id", editingService.id);

      if (!error) {
        setEditingService(null);
        setShowForm(false);
        setFeatures([]);
        fetchServices();
      }
    } else {
      const { error } = await supabase.from("services").insert([serviceData]);

      if (!error) {
        setShowForm(false);
        setFeatures([]);
        fetchServices();
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this service?")) {
      const { error } = await supabase.from("services").delete().eq("id", id);

      if (!error) {
        fetchServices();
      }
    }
  };

  const addFeature = (feature: string) => {
    if (feature && !features.includes(feature)) {
      setFeatures([...features, feature]);
    }
  };

  const removeFeature = (featureToRemove: string) => {
    setFeatures(features.filter((feature) => feature !== featureToRemove));
  };

  const addCustomFeature = () => {
    if (customFeature.trim() && !features.includes(customFeature.trim())) {
      setFeatures([...features, customFeature.trim()]);
      setCustomFeature("");
    }
  };

  const getSessionTypeLabel = (sessionType: string) => {
    return SESSION_TYPE_LABELS[sessionType] || sessionType;
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-slate-gray mb-4">
            Manage Services
          </h1>
          <div className="w-20 h-1 bg-brand-green rounded-full"></div>
        </div>
        <button
          onClick={() => {
            setEditingService(null);
            setFeatures([]);
            setShowForm(true);
          }}
          className="bg-[#568203] hover:bg-[#568203]/90 text-white px-6 py-3 font-bold rounded-full transition-all duration-300 hover:scale-105 flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Add Service</span>
        </button>
      </div>

      {/* Services Grid */}
      {loading ? (
        <CardGridSkeleton count={6} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className={`group p-6 bg-white border-2 ${service.accent_color} rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2`}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute top-4 right-4 bg-brand-green text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <Star className="h-3 w-3" />
                  POPULAR
                </div>
              )}

              {/* Service Image */}
              {service.image_url && (
                <img
                  src={service.image_url}
                  alt={service.title}
                  className="w-full h-48 object-cover rounded-xl mb-4 group-hover:scale-105 transition-transform duration-300"
                />
              )}

              {/* Service Type */}
              <div className="mb-2">
                <span className="bg-brand-green/10 text-brand-green px-3 py-1 rounded-full text-xs font-medium">
                  {getSessionTypeLabel(service.session_type)}
                </span>
              </div>

              {/* Service Title */}
              <h3 className="font-serif font-bold text-xl text-slate-gray mb-2">
                {service.title}
              </h3>

              {/* Service Description */}
              <p className="text-slate-gray/80 mb-4 line-clamp-2">
                {service.description}
              </p>

              {/* Service Details */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center space-x-2 text-slate-gray/70">
                  <Clock className="h-4 w-4 text-brand-green flex-shrink-0" />
                  <span className="text-sm">{service.duration}</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-gray/70">
                  <Tag className="h-4 w-4 text-brand-green flex-shrink-0" />
                  <span className="text-sm font-bold text-brand-green">
                    {formatPrice(service.price)}
                  </span>
                </div>
              </div>

              {/* Features Preview */}
              {service.features && service.features.length > 0 && (
                <div className="mb-4">
                  <div className="text-xs text-slate-gray/60 mb-2">
                    Includes:
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {service.features.slice(0, 3).map((feature, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 bg-brand-green/5 text-brand-green px-2 py-1 rounded text-xs"
                      >
                        <CheckCircle className="h-3 w-3" />
                        {feature}
                      </span>
                    ))}
                    {service.features.length > 3 && (
                      <span className="text-xs text-slate-gray/60">
                        +{service.features.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button
                  onClick={() => {
                    setEditingService(service);
                    setFeatures(service.features || []);
                    setShowForm(true);
                  }}
                  className="flex-1 bg-brand-green/10 text-brand-green hover:bg-brand-green/20 px-4 py-2 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
                >
                  <Edit className="h-4 w-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(service.id)}
                  className="flex-1 bg-red-100 text-red-600 hover:bg-red-200 px-4 py-2 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {services.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-slate-gray/60 text-lg mb-4">
            No services yet. Create your first one!
          </div>
        </div>
      )}

      {/* Service Form Modal - Updated with new fields */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
              {editingService ? "Edit Service" : "Add New Service"}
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
                      name="title"
                      defaultValue={editingService?.title}
                      required
                      className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                      placeholder="e.g., One-on-One Coaching"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Session Type *
                    </label>
                    <select
                      name="session_type"
                      defaultValue={editingService?.session_type || ""}
                      required
                      className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                    >
                      <option value="">Select session type</option>
                      {SESSION_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {getSessionTypeLabel(type)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Duration *
                    </label>
                    <input
                      type="text"
                      name="duration"
                      defaultValue={editingService?.duration}
                      required
                      className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                      placeholder="e.g., 60 minutes"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Price (£) *
                    </label>
                    <input
                      type="number"
                      name="price"
                      defaultValue={editingService?.price || ""}
                      required
                      min="0"
                      step="0.01"
                      className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                      placeholder="e.g., 120"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Image Upload */}
                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Service Image
                    </label>

                    {/* Image Preview */}
                    {editingService?.image_url && (
                      <div className="relative mb-3">
                        <img
                          src={editingService.image_url}
                          alt="Service preview"
                          className="w-full h-32 object-cover rounded-xl border-2 border-brand-green/20"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setEditingService({
                              ...editingService,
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
                          : "Click to upload service image"}
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const imageUrl = await handleImageUpload(
                              file,
                              "services"
                            );
                            if (imageUrl) {
                              if (editingService) {
                                setEditingService({
                                  ...editingService,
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
                        id="service-image-upload"
                      />
                      <label
                        htmlFor="service-image-upload"
                        className="inline-block bg-brand-green/10 text-brand-green hover:bg-brand-green/20 px-3 py-2 rounded-lg transition-colors duration-300 cursor-pointer text-xs font-medium"
                      >
                        Choose File
                      </label>
                    </div>
                    <input
                      type="hidden"
                      name="image_url"
                      value={editingService?.image_url || ""}
                    />
                  </div>

                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      name="popular"
                      defaultChecked={editingService?.popular}
                      className="w-4 h-4 text-brand-green border-2 border-brand-green/20 rounded focus:ring-brand-green/20"
                    />
                    <label className="text-sm font-medium text-slate-gray">
                      Mark as Popular
                    </label>
                  </div>

                  {/* Accent Color */}
                  <div>
                    <label className="block text-sm font-medium text-slate-gray mb-2">
                      Accent Color
                    </label>
                    <div className="flex space-x-4">
                      {ACCENT_COLORS.map((color) => (
                        <label
                          key={color}
                          className="flex items-center space-x-2 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="accent_color"
                            value={color}
                            defaultChecked={
                              editingService?.accent_color === color ||
                              (!editingService && color === ACCENT_COLORS[0])
                            }
                            className="hidden"
                          />
                          <div
                            className={`w-8 h-8 rounded-lg border-2 ${
                              editingService?.accent_color === color ||
                              (!editingService && color === ACCENT_COLORS[0])
                                ? "ring-2 ring-offset-2 ring-brand-green"
                                : "border-transparent"
                            } ${color}`}
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-gray mb-2">
                  Description *
                </label>
                <textarea
                  name="description"
                  defaultValue={editingService?.description}
                  required
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-brand-green/20 rounded-xl focus:border-brand-green focus:outline-none transition-colors duration-300"
                  placeholder="Describe the service and what clients can expect..."
                />
              </div>

              {/* Features Section */}
              <div>
                <label className="block text-sm font-medium text-slate-gray mb-2">
                  Features
                </label>
                <div className="space-y-3">
                  {/* Predefined Features */}
                  <div className="flex flex-wrap gap-2">
                    {DEFAULT_FEATURES.map((feature) => (
                      <button
                        key={feature}
                        type="button"
                        onClick={() => addFeature(feature)}
                        disabled={features.includes(feature)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-300 ${
                          features.includes(feature)
                            ? "bg-brand-green text-white"
                            : "bg-brand-green/10 text-brand-green hover:bg-brand-green/20"
                        }`}
                      >
                        {feature}
                      </button>
                    ))}
                  </div>

                  {/* Custom Feature Input */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customFeature}
                      onChange={(e) => setCustomFeature(e.target.value)}
                      placeholder="Add custom feature..."
                      className="flex-1 px-4 py-2 border-2 border-brand-green/20 rounded-lg focus:border-brand-green focus:outline-none transition-colors duration-300"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addCustomFeature();
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={addCustomFeature}
                      className="bg-brand-green text-white px-4 py-2 rounded-lg hover:bg-brand-green/90 transition-colors duration-300"
                    >
                      Add
                    </button>
                  </div>

                  {/* Selected Features */}
                  {features.length > 0 && (
                    <div className="border-2 border-brand-green/20 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-slate-gray mb-2">
                        Selected Features:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {features.map((feature) => (
                          <span
                            key={feature}
                            className="inline-flex items-center gap-1 bg-brand-green/10 text-brand-green px-3 py-1 rounded-full text-sm"
                          >
                            {feature}
                            <button
                              type="button"
                              onClick={() => removeFeature(feature)}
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
                  {editingService ? "Update Service" : "Create Service"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingService(null);
                    setFeatures([]);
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
