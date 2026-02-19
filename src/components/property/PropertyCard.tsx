import { Link } from "react-router-dom";
import { MapPin, Bed, Bath, Square, Heart, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PropertyCardProps {
  id: string;
  title: string;
  location: string;
  price: string;
  priceLabel?: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  image: string;
  isFeatured?: boolean;
  isVerified?: boolean;
  dealerName?: string;
  dealerId?: string;
  className?: string;
  isFavorite?: boolean;
  onFavoriteToggle?: () => void;
  isProject?: boolean;
  projectName?: string;
  listingType?: 'buy' | 'rent' | 'project';
}

const PropertyCard = ({
  id,
  title,
  location,
  price,
  priceLabel = "Price",
  bedrooms,
  bathrooms,
  area,
  image,
  isFeatured = false,
  isVerified = false,
  dealerName,
  dealerId,
  className,
  isFavorite = false,
  onFavoriteToggle,
  isProject = false,
  projectName,
  listingType,
}: PropertyCardProps) => {
  return (
    <Link
      to={`/property/${id}`}
      className={cn("property-card block group", className)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="property-image w-full h-full object-cover transition-transform duration-700"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {isFeatured && (
            <span className="featured-badge">
              <Star className="w-3 h-3" />
              Featured
            </span>
          )}
          {isProject && (
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-purple-500 text-white">
              Project
            </span>
          )}
          {listingType === 'rent' && (
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-500 text-white">
              For Rent
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onFavoriteToggle?.();
          }}
          className={cn(
            "absolute top-4 right-4 w-9 h-9 rounded-full backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:scale-110",
            isFavorite 
              ? "bg-red-500 opacity-100"
              : "bg-white/90 opacity-0 group-hover:opacity-100 hover:bg-white"
          )}
        >
          <Heart className={cn("w-4 h-4", isFavorite ? "fill-white text-white" : "text-primary")} />
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Price */}
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-2xl font-serif font-semibold text-primary">
            {price}
          </span>
          <span className="text-sm text-muted-foreground">{priceLabel}</span>
        </div>

        {/* Title */}
        <h3 className="font-serif text-lg font-medium text-foreground mb-2 line-clamp-1 group-hover:text-accent transition-colors">
          {title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-muted-foreground mb-4">
          <MapPin className="w-4 h-4" />
          <span className="text-sm line-clamp-1">{location}</span>
        </div>

        {/* Features */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground pt-4 border-t border-border">
          <div className="flex items-center gap-1.5">
            <Bed className="w-4 h-4" />
            <span>{bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-4 h-4" />
            <span>{bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Square className="w-4 h-4" />
            <span>{area}</span>
          </div>
        </div>

        {/* Dealer Info */}
        {dealerName && (
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <span className="text-sm text-muted-foreground">{dealerName}</span>
            {isVerified && (
              <span className="verified-badge">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                Verified
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
};

export default PropertyCard;
