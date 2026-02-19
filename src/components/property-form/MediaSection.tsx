import { Upload, X, Video, Link, Image } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface MediaSectionProps {
  images: string[];
  videoUrl: string;
  virtualTourUrl: string;
  onImagesChange: (images: string[]) => void;
  onVideoUrlChange: (url: string) => void;
  onVirtualTourUrlChange: (url: string) => void;
}

export default function MediaSection({
  images,
  videoUrl,
  virtualTourUrl,
  onImagesChange,
  onVideoUrlChange,
  onVirtualTourUrlChange
}: MediaSectionProps) {
  const removeImage = (index: number) => {
    onImagesChange(images.filter((_, i) => i !== index));
  };

  return (
    <div className="glass-card p-6 rounded-xl space-y-6">
      <h2 className="font-semibold text-foreground flex items-center gap-2">
        <Image className="w-5 h-5 text-gold" />
        Media & Gallery
      </h2>

      {/* Images */}
      <div className="space-y-3">
        <Label>Property Images</Label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, index) => (
            <div key={index} className="relative group aspect-video">
              <img
                src={img}
                alt={`Property ${index + 1}`}
                className="w-full h-full object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute top-2 right-2 w-7 h-7 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-red-600"
              >
                <X className="w-4 h-4" />
              </button>
              {index === 0 && (
                <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-gold text-background text-xs rounded-full">
                  Cover
                </span>
              )}
            </div>
          ))}
          <button
            type="button"
            className="aspect-video border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center gap-2 text-muted-foreground hover:border-gold hover:text-gold transition-colors"
          >
            <Upload className="w-6 h-6" />
            <span className="text-xs text-center">Add Image<br/>(Max 10)</span>
          </button>
        </div>
        <p className="text-xs text-muted-foreground">
          First image will be used as cover. Drag to reorder. Recommended size: 1920x1080px
        </p>
      </div>

      {/* Video URL */}
      <div className="space-y-2">
        <Label htmlFor="videoUrl" className="flex items-center gap-2">
          <Video className="w-4 h-4" />
          Video Tour URL
        </Label>
        <Input
          id="videoUrl"
          type="url"
          value={videoUrl}
          onChange={(e) => onVideoUrlChange(e.target.value)}
          placeholder="https://youtube.com/watch?v=..."
          className="bg-background/50"
        />
        <p className="text-xs text-muted-foreground">
          Add a YouTube or Vimeo video tour link to attract more buyers
        </p>
      </div>

      {/* Virtual Tour URL */}
      <div className="space-y-2">
        <Label htmlFor="virtualTourUrl" className="flex items-center gap-2">
          <Link className="w-4 h-4" />
          360° Virtual Tour URL
        </Label>
        <Input
          id="virtualTourUrl"
          type="url"
          value={virtualTourUrl}
          onChange={(e) => onVirtualTourUrlChange(e.target.value)}
          placeholder="https://matterport.com/..."
          className="bg-background/50"
        />
        <p className="text-xs text-muted-foreground">
          Add a Matterport or other 360° virtual tour link for immersive viewing
        </p>
      </div>
    </div>
  );
}
