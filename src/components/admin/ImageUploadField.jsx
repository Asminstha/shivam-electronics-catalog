import { useState } from 'react';
import { Upload, Trash2, Plus, Image as ImageIcon } from 'lucide-react';
import {
  validateImageFile,
  compressAndConvertImage,
  generateThumbnail,
} from '../../utils/imageUpload';

export default function ImageUploadField({ images = [], onImagesChange, maxImages = 5 }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileSelect = async (e) => {
    const files = Array.from(e.target.files || []);
    
    if (!files.length) return;

    setError('');
    setUploading(true);

    try {
      for (const file of files) {
        // Validate
        const validation = validateImageFile(file);
        if (!validation.valid) {
          setError(validation.error);
          setUploading(false);
          return;
        }

        // Check max images
        if (images.length >= maxImages) {
          setError(`Maximum ${maxImages} images allowed`);
          setUploading(false);
          return;
        }

        // Compress and convert
        const compressedBase64 = await compressAndConvertImage(file);
        
        onImagesChange([...images, compressedBase64]);
      }
    } catch (err) {
      setError('Failed to upload image: ' + err.message);
    } finally {
      setUploading(false);
    }

    // Reset input
    e.target.value = '';
  };

  const handleRemoveImage = (index) => {
    onImagesChange(images.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-3">
          Product Images {images.length > 0 && `(${images.length}/${maxImages})`}
        </label>

        {/* Upload Box */}
        {images.length < maxImages && (
          <label className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 cursor-pointer hover:border-blue-500 dark:hover:border-blue-400 transition-colors group">
            <input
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
                    <Upload size={32} className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="text-sm font-medium">Uploading...</span>
                </>
              ) : (
                <>
                  <Plus size={32} />
                  <span className="text-sm font-medium">Click to upload or drag images</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    JPEG, PNG, WebP, GIF (Max 5MB each)
                  </span>
                </>
              )}
            </div>
          </label>
        )}

        {/* Error Message */}
        {error && (
          <div className="mt-3 p-3 bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-red-700 dark:text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Image Preview Grid */}
        {images.length > 0 && (
          <div className="mt-6">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">
              Preview ({images.length} images)
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {images.map((image, index) => (
                <div
                  key={index}
                  className="relative group rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700"
                >
                  {/* Image */}
                  <img
                    src={image}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-40 object-cover group-hover:opacity-75 transition-opacity"
                  />

                  {/* Overlay with controls */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    {index === 0 && (
                      <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded">
                        Main
                      </span>
                    )}
                  </div>

                  {/* Delete Button */}
                  <button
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
              📌 First image will be the main product thumbnail
            </p>
          </div>
        )}
      </div>
    </div>
  );
}