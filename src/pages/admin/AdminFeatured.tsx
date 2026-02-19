import { useState, useEffect } from 'react';
import { Star, StarOff, Search, Eye, TrendingUp, Calendar, DollarSign } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getProperties, saveProperties, Property } from '@/data/mockData';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function AdminFeatured() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'featured' | 'regular'>('all');

  useEffect(() => {
    setProperties(getProperties());
  }, []);

  const toggleFeatured = (id: string) => {
    const updated = properties.map(p =>
      p.id === id ? { ...p, featured: !p.featured } : p
    );
    setProperties(updated);
    saveProperties(updated);
    const prop = updated.find(p => p.id === id);
    toast.success(prop?.featured ? 'Property featured!' : 'Property unfeatured');
  };

  const filteredProperties = properties.filter(p => {
    const matchesSearch = searchQuery === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.dealerName.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filter === 'featured') return matchesSearch && p.featured;
    if (filter === 'regular') return matchesSearch && !p.featured;
    return matchesSearch;
  });

  const featuredCount = properties.filter(p => p.featured).length;
  const totalViews = properties.filter(p => p.featured).reduce((sum, p) => sum + p.views, 0);
  const avgBoost = featuredCount > 0 ? Math.round((totalViews / featuredCount) * 0.15) : 0;

  return (
    <DashboardLayout type="admin">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-serif font-semibold text-foreground">Featured Properties</h1>
          <p className="text-muted-foreground mt-1">Manage property visibility and boost listings</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                  <Star className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-foreground">{featuredCount}</p>
                  <p className="text-sm text-muted-foreground">Featured</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald/10 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-emerald" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-foreground">{totalViews.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Featured Views</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-foreground">+{avgBoost}%</p>
                  <p className="text-sm text-muted-foreground">Avg Boost</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-purple-500" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-foreground">${featuredCount * 49}</p>
                  <p className="text-sm text-muted-foreground">Revenue</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search properties or dealers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-10 pl-10 pr-4 rounded-lg border border-border bg-background"
                />
              </div>
              <div className="flex gap-2">
                {(['all', 'featured', 'regular'] as const).map((f) => (
                  <Button
                    key={f}
                    variant={filter === f ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilter(f)}
                    className="capitalize"
                  >
                    {f}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Properties List */}
        <div className="space-y-3">
          {filteredProperties.map((property) => (
            <Card key={property.id} className={cn(property.featured && 'border-gold/30 bg-gold/5')}>
              <CardContent className="p-4">
                <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                  <img
                    src={property.images[0]}
                    alt={property.title}
                    className="w-full md:w-24 h-32 md:h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium text-foreground truncate">{property.title}</h3>
                      {property.featured && (
                        <span className="px-2 py-0.5 rounded-full text-xs bg-gold/20 text-gold font-medium">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {property.location.city}, {property.location.country} • By {property.dealerName}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-sm">
                      <span className="text-gold font-medium">${property.price.toLocaleString()}</span>
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" /> {property.views}
                      </span>
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {property.createdAt}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant={property.featured ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => toggleFeatured(property.id)}
                    className={cn(
                      'gap-2 shrink-0',
                      property.featured && 'bg-gold hover:bg-gold/90 text-primary'
                    )}
                  >
                    {property.featured ? (
                      <>
                        <StarOff className="w-4 h-4" />
                        Unfeature
                      </>
                    ) : (
                      <>
                        <Star className="w-4 h-4" />
                        Feature
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
