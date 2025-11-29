// hooks/useImageUpload.ts
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export const useImageUpload = () => {
  const [uploading, setUploading] = useState(false);
  const supabase = createClient();

  const handleImageUpload = async (
    file: File,
    folder: string = "blog-images"
  ) => {
    try {
      setUploading(true);

      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5MB");
        return null;
      }

      if (!file.type.startsWith("image/")) {
        alert("Please upload an image file");
        return null;
      }

      const fileExt = file.name.split(".").pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${folder}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("blog-images")
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from("blog-images").getPublicUrl(filePath);

      return publicUrl;
    } catch (error) {
      alert("Error uploading image: " + error);
      return null;
    } finally {
      setUploading(false);
    }
  };

  return {
    uploading,
    handleImageUpload,
  };
};
