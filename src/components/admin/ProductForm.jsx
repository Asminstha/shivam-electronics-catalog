import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema } from "../../utils/validators";
import { CATEGORIES } from "../../utils/constants";
import { X, Upload, Trash2, Plus } from "lucide-react";
import { useRef, useState } from "react";
import {
  validateImageFile,
  compressAndConvertImage,
} from "../../utils/imageUpload";

export default function ProductForm({
  product,
  onSubmit,
  onCancel,
  isLoading,
}) {
  const isEditing = !!product;
  const fileInputRef = useRef(null);
  const [images, setImages] = useState(product?.images || []);
  const [uploadError, setUploadError] = useState("");
  const [uploading, setUploading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: product || {
      title: "",
      description: "",
      price: "",
      category: "",
      inStock: true,
      stockQuantity: 0,
    },
  });

  // Handle file selection
  const handleFileSelect = async (e) => {
    const files = Array.from(e.target.files || []);

    if (!files.length) return;

    setUploadError("");
    setUploading(true);

    try {
      for (const file of files) {
        // Validate
        const validation = validateImageFile(file);
        if (!validation.valid) {
          setUploadError(validation.error);
          setUploading(false);
          return;
        }

        // Check max images
        if (images.length >= 5) {
          setUploadError("Maximum 5 images allowed");
          setUploading(false);
          return;
        }

        // Compress and convert
        const compressedBase64 = await compressAndConvertImage(file);
        setImages((prev) => [...prev, compressedBase64]);
      }
    } catch (err) {
      setUploadError("Failed to upload image: " + err.message);
    } finally {
      setUploading(false);
    }

    // Reset input
    e.target.value = "";
  };

  // Remove image
  const handleRemoveImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  // Handle form submission
  const handleFormSubmit = (data) => {
    if (images.length === 0) {
      setUploadError("Please upload at least one product image");
      return;
    }

    // Add images to form data
    const formData = {
      ...data,
      images,
      thumbnail: images[0], // First image as thumbnail
      price: Number(data.price),
      stockQuantity: Number(data.stockQuantity),
    };

    onSubmit(formData);
  };

  return (
    <div className="card max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {isEditing ? "Edit Product" : "Add New Product"}
        </h2>
        <button
          onClick={onCancel}
          className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
          aria-label="Close form"
        >
          <X size={24} />
        </button>
      </div>

      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
            Product Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g., Plastic Chair"
            {...register("title")}
            className="input-field"
          />
          {errors.title && (
            <p className="text-red-500 dark:text-red-400 text-sm mt-1">
              {errors.title.message}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            placeholder="Describe your product..."
            {...register("description")}
            rows="4"
            className="input-field resize-none"
          />
          {errors.description && (
            <p className="text-red-500 dark:text-red-400 text-sm mt-1">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Price and Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Price */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Price (NPR) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              placeholder="1500"
              step="0.01"
              {...register("price", { valueAsNumber: false })}
              className="input-field"
            />
            {errors.price && (
              <p className="text-red-500 dark:text-red-400 text-sm mt-1">
                {errors.price.message}
              </p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Category <span className="text-red-500">*</span>
            </label>
            <select {...register("category")} className="input-field">
              <option value="">Select a category</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="text-red-500 dark:text-red-400 text-sm mt-1">
                {errors.category.message}
              </p>
            )}
          </div>
        </div>

        {/* Image Upload Section */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-3">
            Product Images {images.length > 0 && `(${images.length}/5)`}
            <span className="text-red-500">*</span>
          </label>

          {/* Upload Box */}
          {images.length < 5 && (
            <label className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 cursor-pointer hover:border-blue-500 dark:hover:border-blue-400 transition-colors group">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileSelect}
                disabled={uploading}
                className="hidden"
              />
              <div className="flex flex-col items-center gap-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {uploading ? (
                  <>
                    <div className="animate-spin">
                      <Upload
                        size={32}
                        className="text-blue-600 dark:text-blue-400"
                      />
                    </div>
                    <span className="text-sm font-medium">Uploading...</span>
                  </>
                ) : (
                  <>
                    <Plus size={32} />
                    <span className="text-sm font-medium">
                      Click to upload or drag images
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      JPEG, PNG, WebP, GIF (Max 5MB each, Max 5 images)
                    </span>
                  </>
                )}
              </div>
            </label>
          )}

          {/* Error Message */}
          {uploadError && (
            <div className="mt-3 p-3 bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-red-700 dark:text-red-400 text-sm">
                {uploadError}
              </p>
            </div>
          )}

          {/* Image Preview Grid */}
          {images.length > 0 && (
            <div className="mt-6">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-4">
                Uploaded Images ({images.length}/5)
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {images.map((image, index) => (
                  <div
                    key={index}
                    className="relative group rounded-lg overflow-hidden border-2 border-gray-200 dark:border-gray-700"
                  >
                    {/* Image */}
                    <img
                      src={image}
                      alt={`Product ${index + 1}`}
                      className="w-full h-40 object-cover group-hover:opacity-75 transition-opacity"
                    />

                    {/* Main Badge */}
                    {index === 0 && (
                      <div className="absolute top-2 left-2">
                        <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded">
                          Main
                        </span>
                      </div>
                    )}

                    {/* Delete Button */}
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      className="absolute top-2 right-2 p-1 bg-red-600 hover:bg-red-700 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Remove image"
                    >
                      <Trash2 size={16} />
                    </button>

                    {/* Index */}
                    <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                      {index + 1}
                    </div>
                  </div>
                ))}
              </div>

              {/* Info */}
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
                📌 First image will be the main product thumbnail. Drag to
                reorder (coming soon).
              </p>
            </div>
          )}
        </div>

        {/* Stock Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Stock Quantity */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Stock Quantity
            </label>
            <input
              type="number"
              placeholder="50"
              min="0"
              {...register("stockQuantity")}
              className="input-field"
            />
            {errors.stockQuantity && (
              <p className="text-red-500 dark:text-red-400 text-sm mt-1">
                {errors.stockQuantity.message}
              </p>
            )}
          </div>

          {/* In Stock Checkbox */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Status
            </label>
            <label className="flex items-center gap-3 cursor-pointer p-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <input
                type="checkbox"
                {...register("inStock")}
                className="w-5 h-5 text-blue-600 rounded cursor-pointer"
              />
              <span className="text-gray-700 dark:text-gray-300 font-medium">
                Mark as In Stock
              </span>
            </label>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
          <button
            type="submit"
            disabled={isLoading || uploading}
            className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-blue-400 disabled:to-cyan-400 text-white rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
          >
            {isLoading
              ? "Saving..."
              : isEditing
                ? "Update Product"
                : "Add Product"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-3 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
