import { ArrowRight, TrendingUp, MapPin, Bed, Bath, Square } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MOCK_PROPERTIES } from "@/data/mockData";

const TrendingProperties = () => {
  // Get a mix of buy, rent, and project properties
  const buyProperties = MOCK_PROPERTIES.filter(p => p.listingType === 'buy').slice(0, 2);
  const rentProperties = MOCK_PROPERTIES.filter(p => p.listingType === 'rent').slice(0, 2);
  const projectProperties = MOCK_PROPERTIES.filter(p => p.listingType === 'project').slice(0, 2);

  const allTrending = [...buyProperties, ...rentProperties, ...projectProperties].slice(0, 6);

  const formatPrice = (price: number, priceType: string) => {
    if (price >= 1000000) {
      return `$${(price / 1000000).toFixed(1)}M${priceType === 'rent' ? '/mo' : ''}`;
    }
    return `$${price.toLocaleString()}${priceType === 'rent' ? '/mo' : ''}`;
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'buy': return 'bg-emerald/20 text-emerald';
      case 'rent': return 'bg-accent/20 text-accent';
      case 'project': return 'bg-gold/20 text-gold';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald/10 text-emerald text-sm font-medium mb-4">
              <TrendingUp className="w-4 h-4" />
              Trending Now
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground">
              Popular Properties This Week
            </h2>
            <p className="text-muted-foreground mt-2">
              Explore the most viewed and sought-after listings
            </p>
          </div>
          <Link to="/properties">
            <Button variant="outline" className="gap-2">
              View All Properties
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Property Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allTrending.map((property) => (
            <Link 
              key={property.id} 
              to={`/property/${property.id}`}
              className="group"
            >
              <div className="bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-xl">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={property.images[0]}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Type Badge */}
                  <div className={`absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-medium uppercase ${getTypeColor(property.listingType)}`}>
                    {property.listingType === 'project' ? 'New Project' : property.listingType}
                  </div>
                  {/* Featured Badge */}
                  {property.featured && (
                    <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-gold text-primary text-xs font-medium">
                      Featured
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  {/* Price */}
                  <div className="text-xl font-serif font-semibold text-foreground mb-2">
                    {property.isProject && property.priceRange 
                      ? `$${(property.priceRange.min / 1000).toFixed(0)}K - $${(property.priceRange.max / 1000000).toFixed(1)}M`
                      : formatPrice(property.price, property.priceType)
                    }
                  </div>

                  {/* Title */}
                  <h3 className="font-medium text-foreground mb-2 group-hover:text-accent transition-colors line-clamp-1">
                    {property.title}
                  </h3>

                  {/* Location */}
                  <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-4">
                    <MapPin className="w-4 h-4" />
                    <span className="line-clamp-1">{property.location.city}, {property.location.country}</span>
                  </div>

                  {/* Details */}
                  {!property.isProject ? (
                    <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                      {property.bedrooms > 0 && (
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                          <Bed className="w-4 h-4" />
                          <span>{property.bedrooms} Beds</span>
                        </div>
                      )}
                      {property.bathrooms > 0 && (
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                          <Bath className="w-4 h-4" />
                          <span>{property.bathrooms} Baths</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Square className="w-4 h-4" />
                        <span>{property.area.toLocaleString()} sqft</span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                      <div className="text-sm text-muted-foreground">
                        <span className="text-foreground font-medium">{property.availableUnits}</span> units available
                      </div>
                      <div className="text-sm text-emerald">
                        {property.builder}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Category Quick Links */}
        <div className="grid grid-cols-3 gap-4 mt-12">
          <Link 
            to="/properties?type=buy" 
            className="group p-6 bg-card rounded-2xl border border-border/50 hover:border-emerald/50 transition-all text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-emerald/20 transition-colors">
              <span className="text-2xl">🏠</span>
            </div>
            <h4 className="font-medium text-foreground">Properties for Sale</h4>
            <p className="text-sm text-muted-foreground mt-1">Explore {buyProperties.length * 100}+ listings</p>
          </Link>
          <Link 
            to="/properties?type=rent" 
            className="group p-6 bg-card rounded-2xl border border-border/50 hover:border-accent/50 transition-all text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/20 transition-colors">
              <span className="text-2xl">🔑</span>
            </div>
            <h4 className="font-medium text-foreground">Rentals</h4>
            <p className="text-sm text-muted-foreground mt-1">Find your next home</p>
          </Link>
          <Link 
            to="/properties?type=projects" 
            className="group p-6 bg-card rounded-2xl border border-border/50 hover:border-gold/50 transition-all text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-gold/20 transition-colors">
              <span className="text-2xl">🏗️</span>
            </div>
            <h4 className="font-medium text-foreground">New Projects</h4>
            <p className="text-sm text-muted-foreground mt-1">Pre-launch offers</p>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TrendingProperties;
