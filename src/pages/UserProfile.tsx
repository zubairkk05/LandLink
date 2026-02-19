import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Settings, LogOut, MapPin, Bed, Bath, Maximize } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useFavorites } from '@/contexts/FavoritesContext';
import { getProperties, Property } from '@/data/mockData';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function UserProfile() {
  const { user, logout } = useAuth();
  const { favorites } = useFavorites();
  const [favoriteProperties, setFavoriteProperties] = useState<Property[]>([]);

  useEffect(() => {
    const all = getProperties();
    setFavoriteProperties(all.filter(p => favorites.includes(p.id)));
  }, [favorites]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-20">
        <div className="container max-w-4xl mx-auto px-4">
          <div className="glass-card p-8 rounded-2xl mb-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold/20 to-emerald/20 flex items-center justify-center">
                <span className="text-3xl text-gold font-semibold">{user?.name?.charAt(0)}</span>
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-display text-foreground">{user?.name}</h1>
                <p className="text-muted-foreground">{user?.email}</p>
              </div>
              <Button variant="outline" onClick={logout}><LogOut className="w-4 h-4 mr-2" />Logout</Button>
            </div>
          </div>

          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-border flex items-center gap-2">
              <Heart className="w-5 h-5 text-gold" />
              <h2 className="font-semibold">Saved Properties ({favoriteProperties.length})</h2>
            </div>
            <div className="divide-y divide-border">
              {favoriteProperties.length === 0 ? (
                <div className="p-12 text-center text-muted-foreground">
                  <Heart className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No saved properties yet</p>
                  <Link to="/properties" className="text-gold hover:underline text-sm">Browse properties</Link>
                </div>
              ) : favoriteProperties.map(p => (
                <Link key={p.id} to={`/property/${p.id}`} className="flex gap-4 p-4 hover:bg-muted/30 transition-colors">
                  <img src={p.images[0]} alt={p.title} className="w-24 h-24 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{p.title}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" />{p.location.city}</p>
                    <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Bed className="w-3 h-3" />{p.bedrooms}</span>
                      <span className="flex items-center gap-1"><Bath className="w-3 h-3" />{p.bathrooms}</span>
                      <span className="flex items-center gap-1"><Maximize className="w-3 h-3" />{p.area} sqft</span>
                    </div>
                  </div>
                  <p className="text-gold font-semibold">${p.price.toLocaleString()}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
