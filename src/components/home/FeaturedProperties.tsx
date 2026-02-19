import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import PropertyCard from "@/components/property/PropertyCard";
import { Button } from "@/components/ui/button";

const featuredProperties = [
  {
    id: "1",
    title: "Modern Penthouse with Panoramic Views",
    location: "Manhattan, New York, USA",
    price: "$4,500,000",
    bedrooms: 4,
    bathrooms: 3,
    area: "3,200 sqft",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop",
    isFeatured: true,
    isVerified: true,
    dealerName: "Elite Properties NYC",
  },
  {
    id: "2",
    title: "Waterfront Villa with Private Beach",
    location: "Palm Jumeirah, Dubai, UAE",
    price: "$8,200,000",
    bedrooms: 6,
    bathrooms: 7,
    area: "12,000 sqft",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2070&auto=format&fit=crop",
    isFeatured: true,
    isVerified: true,
    dealerName: "Dubai Luxury Homes",
  },
  {
    id: "3",
    title: "Historic Chateau in Wine Country",
    location: "Bordeaux, France",
    price: "$12,500,000",
    bedrooms: 8,
    bathrooms: 6,
    area: "18,500 sqft",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
    isFeatured: true,
    isVerified: true,
    dealerName: "French Estates International",
  },
  {
    id: "4",
    title: "Contemporary Smart Home",
    location: "Beverly Hills, California, USA",
    price: "$6,800,000",
    bedrooms: 5,
    bathrooms: 5,
    area: "6,800 sqft",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
    isFeatured: true,
    isVerified: true,
    dealerName: "California Dream Realty",
  },
];

const FeaturedProperties = () => {
  return (
    <section className="py-24 bg-gradient-pearl">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="text-accent font-medium text-sm uppercase tracking-wider mb-3 block">
              Curated Selection
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-foreground">
              Featured Luxury Properties
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl">
              Handpicked premium properties from verified dealers worldwide. Each listing represents the pinnacle of luxury living.
            </p>
          </div>
          <Link to="/properties">
            <Button variant="outline" size="lg" className="group">
              View All Properties
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProperties.map((property, index) => (
            <div
              key={property.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <PropertyCard {...property} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
