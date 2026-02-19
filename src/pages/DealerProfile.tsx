import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Building2, Mail, Phone, Globe, MapPin, CheckCircle, Calendar, Eye, MessageSquare, Star, ArrowLeft } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PropertyCard from '@/components/property/PropertyCard';
import { Button } from '@/components/ui/button';
import { getDealers, getProperties, Dealer, Property } from '@/data/mockData';
import { useFavorites } from '@/contexts/FavoritesContext';
import { cn } from '@/lib/utils';

export default function DealerProfile() {
  const { id } = useParams<{ id: string }>();
  const [dealer, setDealer] = useState<Dealer | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [filter, setFilter] = useState<'all' | 'sale' | 'rent' | 'project'>('all');
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    const dealers = getDealers();
    const foundDealer = dealers.find(d => d.id === id);
    setDealer(foundDealer || null);

    if (foundDealer) {
      const allProperties = getProperties().filter(p => p.dealerId === foundDealer.id && p.status === 'active');
      setProperties(allProperties);
    }
  }, [id]);

  if (!dealer) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-6 pt-32 pb-20 text-center">
          <h1 className="text-2xl font-serif font-semibold">Dealer not found</h1>
          <Link to="/properties" className="text-gold hover:underline mt-4 inline-block">
            Browse Properties
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const filteredProperties = properties.filter(p => {
    if (filter === 'all') return true;
    if (filter === 'sale') return p.listingType === 'buy';
    if (filter === 'rent') return p.listingType === 'rent';
    if (filter === 'project') return p.listingType === 'project';
    return true;
  });

  const stats = {
    sale: properties.filter(p => p.listingType === 'buy').length,
    rent: properties.filter(p => p.listingType === 'rent').length,
    project: properties.filter(p => p.listingType === 'project').length,
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-12 bg-gradient-pearl">
        <div className="container mx-auto px-6">
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Properties
          </Link>

          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-gold/20 to-emerald/20 flex items-center justify-center">
              <span className="text-4xl font-serif font-semibold text-gold">
                {dealer.name.charAt(0)}
              </span>
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl md:text-4xl font-serif font-semibold text-foreground">
                  {dealer.name}
                </h1>
                {dealer.verified && (
                  <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-emerald/10 text-emerald text-sm">
                    <CheckCircle className="w-4 h-4" />
                    Verified
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground mb-4">
                <Building2 className="w-4 h-4" />
                {dealer.company}
              </div>
              {dealer.bio && (
                <p className="text-muted-foreground max-w-2xl">{dealer.bio}</p>
              )}
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-2">
              <Button size="lg" className="gap-2">
                <Mail className="w-4 h-4" />
                Contact Agent
              </Button>
              {dealer.phone && (
                <Button variant="outline" size="lg" className="gap-2">
                  <Phone className="w-4 h-4" />
                  {dealer.phone}
                </Button>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
            <div className="p-4 rounded-xl bg-white/50 backdrop-blur-sm border border-border">
              <p className="text-2xl font-semibold text-foreground">{dealer.listingsCount}</p>
              <p className="text-sm text-muted-foreground">Total Listings</p>
            </div>
            <div className="p-4 rounded-xl bg-white/50 backdrop-blur-sm border border-border">
              <p className="text-2xl font-semibold text-foreground">{dealer.totalViews.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Total Views</p>
            </div>
            <div className="p-4 rounded-xl bg-white/50 backdrop-blur-sm border border-border">
              <p className="text-2xl font-semibold text-foreground">{dealer.totalLeads}</p>
              <p className="text-sm text-muted-foreground">Leads Generated</p>
            </div>
            <div className="p-4 rounded-xl bg-white/50 backdrop-blur-sm border border-border">
              <p className="text-2xl font-semibold text-foreground capitalize">{dealer.plan}</p>
              <p className="text-sm text-muted-foreground">Plan</p>
            </div>
            <div className="p-4 rounded-xl bg-white/50 backdrop-blur-sm border border-border">
              <p className="text-2xl font-semibold text-foreground">{dealer.joinedAt}</p>
              <p className="text-sm text-muted-foreground">Member Since</p>
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-wrap gap-6 mt-6 text-sm text-muted-foreground">
            {dealer.address && (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {dealer.address}
              </div>
            )}
            {dealer.website && (
              <a
                href={dealer.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <Globe className="w-4 h-4" />
                {dealer.website}
              </a>
            )}
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Joined {dealer.joinedAt}
            </div>
          </div>

          {/* Specialties */}
          {dealer.specialties && dealer.specialties.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {dealer.specialties.map((specialty) => (
                <span
                  key={specialty}
                  className="px-3 py-1.5 rounded-full bg-gold/10 text-gold text-sm"
                >
                  {specialty}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Properties */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          {/* Filter Tabs */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-serif font-semibold text-foreground">
              Properties by {dealer.name.split(' ')[0]}
            </h2>
            <div className="flex gap-2">
              {[
                { key: 'all', label: 'All', count: properties.length },
                { key: 'sale', label: 'For Sale', count: stats.sale },
                { key: 'rent', label: 'For Rent', count: stats.rent },
                { key: 'project', label: 'Projects', count: stats.project },
              ].map(({ key, label, count }) => (
                <button
                  key={key}
                  onClick={() => setFilter(key as typeof filter)}
                  className={cn(
                    'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                    filter === key
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:text-foreground'
                  )}
                >
                  {label} ({count})
                </button>
              ))}
            </div>
          </div>

          {/* Properties Grid */}
          {filteredProperties.length > 0 ? (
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
                    price={
                      property.priceType === 'rent'
                        ? `$${property.price.toLocaleString()}/mo`
                        : `$${property.price.toLocaleString()}`
                    }
                    bedrooms={property.bedrooms}
                    bathrooms={property.bathrooms}
                    area={`${property.area.toLocaleString()} sqft`}
                    image={property.images[0]}
                    isFeatured={property.featured}
                    isVerified={property.verified}
                    dealerName={property.dealerName}
                    dealerId={property.dealerId}
                    isFavorite={isFavorite(property.id)}
                    onFavoriteToggle={() => toggleFavorite(property.id)}
                    isProject={property.isProject}
                    projectName={property.projectName}
                    listingType={property.listingType}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No properties found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
