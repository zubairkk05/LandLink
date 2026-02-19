import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Search, SlidersHorizontal, Grid, Map, Heart, ChevronDown } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyCard from "@/components/property/PropertyCard";
import PropertyMap from "@/components/map/PropertyMap";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getProperties, Property } from "@/data/mockData";
import { useFavorites } from "@/contexts/FavoritesContext";

const propertyTypes = ["All Types", "House", "Apartment", "Villa", "Penthouse", "Plot", "Commercial", "Office", "Warehouse", "Farmhouse"];
const bedroomOptions = ["Any", "1+", "2+", "3+", "4+", "5+"];
const priceRanges = ["Any Price", "$100K - $500K", "$500K - $1M", "$1M - $3M", "$3M - $5M", "$5M - $10M", "$10M+"];
const categories = ["All", "Residential", "Commercial", "Plots", "Projects", "Luxury", "Farmhouse"];

const Properties = () => {
  const [searchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [selectedType, setSelectedType] = useState("All Types");
  const [selectedBedrooms, setSelectedBedrooms] = useState("Any");
  const [selectedPrice, setSelectedPrice] = useState("Any Price");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [properties, setProperties] = useState<Property[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<string | null>(null);
  const { isFavorite, toggleFavorite } = useFavorites();

  const listingType = searchParams.get("type") || "buy";

  useEffect(() => {
    let allProperties = getProperties().filter(p => p.status === 'active');
    
    // Filter by listing type
    if (listingType === 'buy') {
      allProperties = allProperties.filter(p => p.listingType === 'buy');
    } else if (listingType === 'rent') {
      allProperties = allProperties.filter(p => p.listingType === 'rent');
    } else if (listingType === 'projects') {
      allProperties = allProperties.filter(p => p.listingType === 'project' || p.isProject);
    }
    
    setProperties(allProperties);
  }, [listingType]);

  // Filter properties
  const filteredProperties = properties.filter(p => {
    const matchesSearch = searchQuery === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.city.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = selectedType === "All Types" ||
      p.type.toLowerCase() === selectedType.toLowerCase();
    
    const matchesBedrooms = selectedBedrooms === "Any" ||
      p.bedrooms >= parseInt(selectedBedrooms.replace("+", ""));
    
    const matchesCategory = selectedCategory === "All" ||
      (p.category && p.category.toLowerCase() === selectedCategory.toLowerCase());
    
    let matchesPrice = true;
    if (selectedPrice !== "Any Price") {
      const priceMap: Record<string, [number, number]> = {
        "$100K - $500K": [100000, 500000],
        "$500K - $1M": [500000, 1000000],
        "$1M - $3M": [1000000, 3000000],
        "$3M - $5M": [3000000, 5000000],
        "$5M - $10M": [5000000, 10000000],
        "$10M+": [10000000, Infinity],
      };
      const range = priceMap[selectedPrice];
      if (range) {
        matchesPrice = p.price >= range[0] && p.price <= range[1];
      }
    }

    return matchesSearch && matchesType && matchesBedrooms && matchesPrice && matchesCategory;
  });

  // Map markers
  const mapMarkers = filteredProperties.map(p => ({
    id: p.id,
    lat: p.location.lat,
    lng: p.location.lng,
    title: p.title,
    price: `$${p.price.toLocaleString()}`,
  }));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <section className="pt-32 pb-12 bg-gradient-pearl">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4">
              {listingType === "rent" ? "Properties for Rent" : listingType === "projects" ? "New Projects & Pre-Booking" : "Properties for Sale"}
            </h1>
            <p className="text-muted-foreground text-lg">
              {listingType === "projects" 
                ? "Discover new construction projects from top builders. Book your dream home before completion."
                : `Discover ${filteredProperties.length.toLocaleString()}+ luxury properties worldwide. Filter by location, price, and amenities.`}
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filters Bar */}
      <section className="sticky top-[72px] z-40 bg-white/90 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
            {/* Search Input */}
            <div className="flex-1 relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by location, property name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-4 rounded-xl bg-secondary/50 border border-border/50 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex items-center gap-3 flex-wrap">
              {/* Quick Filters */}
              <div className="hidden md:flex items-center gap-2">
                <div className="relative">
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="h-10 pl-4 pr-10 rounded-lg bg-secondary/50 border border-border/50 appearance-none cursor-pointer text-sm"
                  >
                    {propertyTypes.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>

                <div className="relative">
                  <select
                    value={selectedBedrooms}
                    onChange={(e) => setSelectedBedrooms(e.target.value)}
                    className="h-10 pl-4 pr-10 rounded-lg bg-secondary/50 border border-border/50 appearance-none cursor-pointer text-sm"
                  >
                    {bedroomOptions.map((option) => (
                      <option key={option}>{option} Beds</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>

                <div className="relative">
                  <select
                    value={selectedPrice}
                    onChange={(e) => setSelectedPrice(e.target.value)}
                    className="h-10 pl-4 pr-10 rounded-lg bg-secondary/50 border border-border/50 appearance-none cursor-pointer text-sm"
                  >
                    {priceRanges.map((range) => (
                      <option key={range}>{range}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              {/* More Filters Button */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </Button>

              {/* View Toggle */}
              <div className="flex items-center gap-1 p-1 bg-secondary rounded-lg">
                <button
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "p-2 rounded-md transition-colors",
                    viewMode === "grid"
                      ? "bg-white shadow-sm text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("map")}
                  className={cn(
                    "p-2 rounded-md transition-colors",
                    viewMode === "map"
                      ? "bg-white shadow-sm text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Map className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Filters Panel */}
          {showFilters && (
            <div className="md:hidden mt-4 pt-4 border-t border-border animate-slide-down">
              <div className="flex flex-wrap gap-2">
                {propertyTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm transition-colors",
                      selectedType === type
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-foreground hover:bg-secondary/80"
                    )}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          {/* Results Header */}
          <div className="flex items-center justify-between mb-8">
            <p className="text-muted-foreground">
              Showing <span className="text-foreground font-medium">{filteredProperties.length}</span> properties
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Sort by:</span>
              <Select defaultValue="newest">
                <SelectTrigger className="h-9 w-[160px] bg-background border-border/50 text-sm">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Properties Grid */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProperties.map((property, index) => (
                <div
                  key={property.id}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <PropertyCard
                    id={property.id}
                    title={property.title}
                    location={`${property.location.city}, ${property.location.country}`}
                    price={property.priceType === 'rent' ? `$${property.price.toLocaleString()}/mo` : `$${property.price.toLocaleString()}`}
                    bedrooms={property.bedrooms}
                    bathrooms={property.bathrooms}
                    area={`${property.area.toLocaleString()} sqft`}
                    image={property.images[0]}
                    isFeatured={property.featured}
                    isVerified={property.verified}
                    dealerName={property.dealerName}
                    isFavorite={isFavorite(property.id)}
                    onFavoriteToggle={() => toggleFavorite(property.id)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Interactive Map */}
              <div className="lg:order-2 h-[600px] rounded-2xl overflow-hidden sticky top-40">
                <PropertyMap
                  markers={mapMarkers}
                  onMarkerClick={(id) => setSelectedProperty(id)}
                  selectedMarkerId={selectedProperty}
                />
              </div>
              
              {/* Properties List */}
              <div className="space-y-4">
                {filteredProperties.map((property, index) => (
                  <div
                    key={property.id}
                    className={cn(
                      "animate-slide-up cursor-pointer transition-all",
                      selectedProperty === property.id && "ring-2 ring-gold rounded-xl"
                    )}
                    style={{ animationDelay: `${index * 50}ms` }}
                    onClick={() => setSelectedProperty(property.id)}
                  >
                    <div className="flex gap-4 p-4 glass-card rounded-xl hover:shadow-lg transition-shadow">
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-32 h-24 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-medium text-foreground truncate">{property.title}</h3>
                            <p className="text-sm text-muted-foreground">{property.location.city}, {property.location.country}</p>
                          </div>
                          <button
                            onClick={(e) => { e.stopPropagation(); toggleFavorite(property.id); }}
                            className="p-1.5 rounded-full hover:bg-muted transition-colors"
                          >
                            <Heart className={cn("w-4 h-4", isFavorite(property.id) ? "fill-red-500 text-red-500" : "text-muted-foreground")} />
                          </button>
                        </div>
                        <p className="text-lg font-semibold text-gold mt-1">
                          ${property.price.toLocaleString()}
                          {property.priceType === 'rent' && <span className="text-sm text-muted-foreground">/mo</span>}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                          <span>{property.bedrooms} beds</span>
                          <span>{property.bathrooms} baths</span>
                          <span>{property.area.toLocaleString()} sqft</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Properties
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Properties;
