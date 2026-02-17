import { useState } from 'react';
import { Upload, X, Loader2 } from 'lucide-react';
import { ExternalBlob } from '../../backend';

interface CoverImageUploaderProps {
  currentImage: ExternalBlob | null;
  onImageChange: (image: ExternalBlob | null) => void;
}

export default function CoverImageUploader({ currentImage, onImageChange }: CoverImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);
      
      const blob = ExternalBlob.fromBytes(uint8Array).withUploadProgress((percentage) => {
        setUploadProgress(percentage);
      });

      onImageChange(blob);
    } catch (error) {
      console.error('Upload error:', error);
      alert('Failed to upload image');
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleRemove = () => {
    onImageChange(null);
  };

  return (
    <div>
      {currentImage ? (
        <div className="relative">
          <img
            src={currentImage.getDirectURL()}
            alt="Cover"
            className="w-full h-48 object-cover rounded-lg border"
          />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-2 right-2 p-2 bg-destructive text-destructive-foreground rounded-lg hover:bg-destructive/90"
          >
            <X size={18} />
          </button>
        </div>
      ) : (
        <div className="border-2 border-dashed rounded-lg p-8 text-center">
          {uploading ? (
            <div>
              <Loader2 size={48} className="animate-spin text-primary mx-auto mb-4" />
              <p className="text-sm text-muted-foreground">Uploading... {uploadProgress}%</p>
            </div>
          ) : (
            <label className="cursor-pointer">
              <Upload size={48} className="text-muted-foreground mx-auto mb-4" />
              <p className="text-sm text-muted-foreground mb-2">Click to upload cover image</p>
              <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </label>
          )}
        </div>
      )}
    </div>
  );
}
