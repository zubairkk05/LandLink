import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  Bed,
  Bath,
  Square,
  Heart,
  Share2,
  Phone,
  MessageCircle,
  Calendar,
  Shield,
  TrendingUp,
  Home,
  Car,
  Wifi,
  Wind,
  Waves,
  TreeDeciduous,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ImageGallery from "@/components/property/ImageGallery";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Mock property data
const propertyData = {
  id: "1",
  title: "Modern Penthouse with Panoramic Views",
  location: "432 Park Avenue, Manhattan, New York, USA",
  price: "$4,500,000",
  pricePerSqft: "$1,406/sqft",
  bedrooms: 4,
  bathrooms: 3,
  area: "3,200 sqft",
  yearBuilt: 2019,
  propertyType: "Penthouse",
  images: [
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
  ],
  description: `This exceptional penthouse offers an unparalleled living experience in the heart of Manhattan. Spanning the entire top floor of one of New York's most prestigious addresses, this residence combines modern luxury with timeless elegance.

Floor-to-ceiling windows provide breathtaking panoramic views of Central Park and the Manhattan skyline. The open-concept living space features custom Italian marble flooring, a chef's kitchen with top-of-the-line appliances, and a private terrace perfect for entertaining.

The primary suite is a true sanctuary, complete with a spa-like bathroom featuring a soaking tub with skyline views and a spacious walk-in closet. Three additional bedrooms each offer en-suite bathrooms and ample natural light.`,
  features: [
    { icon: Wind, name: "Central AC" },
    { icon: Car, name: "Private Garage" },
    { icon: Wifi, name: "Smart Home" },
    { icon: Waves, name: "Rooftop Pool" },
    { icon: TreeDeciduous, name: "Private Terrace" },
    { icon: Shield, name: "24/7 Security" },
  ],
  dealer: {
    name: "Elite Properties NYC",
    agent: "Michael Thompson",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
    isVerified: true,
    phone: "+1 (212) 555-0123",
    listings: 45,
    yearsExperience: 12,
  },
  roi: {
    estimatedRent: "$25,000/month",
    appreciation: "+8.5% annually",
    capRate: "4.2%",
  },
};

const PropertyDetail = () => {
  const { id } = useParams();
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Breadcrumb */}
      <div className="pt-24 pb-4 bg-secondary/30">
        <div className="container mx-auto px-6">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/properties" className="hover:text-foreground transition-colors">
              Properties
            </Link>
            <span>/</span>
            <span className="text-foreground">{propertyData.title}</span>
          </nav>
        </div>
      </div>

      {/* Image Gallery */}
      <section className="pb-8">
        <div className="container mx-auto px-6">
          {/* Action Buttons */}
          <div className="flex justify-end gap-2 mb-4">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full transition-all",
                isLiked
                  ? "bg-red-500 text-white"
                  : "bg-card border border-border/50 text-foreground hover:bg-secondary"
              )}
            >
              <Heart className={cn("w-5 h-5", isLiked && "fill-current")} />
              <span className="text-sm">{isLiked ? "Saved" : "Save"}</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/50 text-foreground hover:bg-secondary transition-all">
              <Share2 className="w-5 h-5" />
              <span className="text-sm">Share</span>
            </button>
          </div>

          <ImageGallery images={propertyData.images} title={propertyData.title} />
        </div>
      </section>

      {/* Property Details */}
      <section className="py-8">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Header */}
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <span className="featured-badge mb-3 inline-block">Featured</span>
                    <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground">
                      {propertyData.title}
                    </h1>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground mb-6">
                  <MapPin className="w-5 h-5" />
                  <span>{propertyData.location}</span>
                </div>

                {/* Price & Key Stats */}
                <div className="flex flex-wrap items-center gap-6">
                  <div>
                    <p className="font-serif text-4xl font-semibold text-foreground">
                      {propertyData.price}
                    </p>
                    <p className="text-muted-foreground">{propertyData.pricePerSqft}</p>
                  </div>
                  <div className="h-12 w-px bg-border" />
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <Bed className="w-5 h-5 text-muted-foreground" />
                      <span className="font-medium">{propertyData.bedrooms} Beds</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bath className="w-5 h-5 text-muted-foreground" />
                      <span className="font-medium">{propertyData.bathrooms} Baths</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Square className="w-5 h-5 text-muted-foreground" />
                      <span className="font-medium">{propertyData.area}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="p-6 rounded-2xl bg-card border border-border/50">
                <h2 className="font-serif text-2xl font-semibold mb-4">About This Property</h2>
                <div className="prose prose-gray max-w-none">
                  {propertyData.description.split("\n\n").map((paragraph, index) => (
                    <p key={index} className="text-muted-foreground leading-relaxed mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="p-6 rounded-2xl bg-card border border-border/50">
                <h2 className="font-serif text-2xl font-semibold mb-6">Features & Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {propertyData.features.map((feature) => (
                    <div
                      key={feature.name}
                      className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50"
                    >
                      <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                        <feature.icon className="w-5 h-5 text-accent" />
                      </div>
                      <span className="font-medium text-foreground">{feature.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ROI Info */}
              <div className="p-6 rounded-2xl bg-card border border-border/50">
                <div className="flex items-center gap-2 mb-6">
                  <TrendingUp className="w-6 h-6 text-emerald" />
                  <h2 className="font-serif text-2xl font-semibold">Investment Insights</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="p-4 rounded-xl bg-emerald/10 border border-emerald/20">
                    <p className="text-sm text-muted-foreground mb-1">Estimated Rental</p>
                    <p className="text-2xl font-serif font-semibold text-emerald">
                      {propertyData.roi.estimatedRent}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-accent/10 border border-accent/20">
                    <p className="text-sm text-muted-foreground mb-1">Appreciation Rate</p>
                    <p className="text-2xl font-serif font-semibold text-accent">
                      {propertyData.roi.appreciation}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                    <p className="text-sm text-muted-foreground mb-1">Cap Rate</p>
                    <p className="text-2xl font-serif font-semibold text-foreground">
                      {propertyData.roi.capRate}
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="p-6 rounded-2xl bg-card border border-border/50">
                <h2 className="font-serif text-2xl font-semibold mb-6">Location</h2>
                <div className="aspect-video rounded-xl bg-secondary/50 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">Interactive Map</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Card */}
              <div className="sticky top-28 p-6 rounded-2xl bg-card border border-border/50 shadow-luxury">
                {/* Dealer Info */}
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
                  <img
                    src={propertyData.dealer.image}
                    alt={propertyData.dealer.agent}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-foreground">
                        {propertyData.dealer.agent}
                      </p>
                      {propertyData.dealer.isVerified && (
                        <span className="verified-badge text-xs">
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
                    <p className="text-sm text-muted-foreground">
                      {propertyData.dealer.name}
                    </p>
                  </div>
                </div>

                {/* Dealer Stats */}
                <div className="flex gap-4 mb-6">
                  <div className="flex-1 text-center p-3 rounded-lg bg-secondary/50">
                    <p className="font-serif text-xl font-semibold text-foreground">
                      {propertyData.dealer.listings}
                    </p>
                    <p className="text-xs text-muted-foreground">Listings</p>
                  </div>
                  <div className="flex-1 text-center p-3 rounded-lg bg-secondary/50">
                    <p className="font-serif text-xl font-semibold text-foreground">
                      {propertyData.dealer.yearsExperience}
                    </p>
                    <p className="text-xs text-muted-foreground">Years Exp.</p>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="space-y-3">
                  <Button variant="emerald" className="w-full" size="lg">
                    <Phone className="w-4 h-4" />
                    Call Now
                  </Button>
                  <Button variant="gold" className="w-full" size="lg">
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </Button>
                  <Button variant="outline" className="w-full" size="lg">
                    <Calendar className="w-4 h-4" />
                    Schedule Visit
                  </Button>
                </div>

                {/* Trust Badge */}
                <div className="mt-6 p-4 rounded-xl bg-emerald/10 border border-emerald/20">
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-emerald" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Verified Dealer
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Background checked & verified by Landlink
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PropertyDetail;
