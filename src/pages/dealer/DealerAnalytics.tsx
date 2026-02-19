import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Eye, MessageSquare, Building2, DollarSign } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { getProperties, Property } from '@/data/mockData';

export default function DealerAnalytics() {
  const { user } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);

  useEffect(() => {
    const allProperties = getProperties();
    const dealerProperties = allProperties.filter(p => p.dealerId === user?.id || p.dealerId === '2');
    setProperties(dealerProperties);
  }, [user]);

  const totalViews = properties.reduce((sum, p) => sum + p.views, 0);
  const totalLeads = properties.reduce((sum, p) => sum + p.inquiries, 0);
  const activeListings = properties.filter(p => p.status === 'active').length;
  const totalValue = properties.reduce((sum, p) => p.priceType === 'sale' ? sum + p.price : sum, 0);

  const stats = [
    { 
      label: 'Total Views', 
      value: totalViews.toLocaleString(), 
      change: '+12.5%', 
      isPositive: true,
      icon: Eye 
    },
    { 
      label: 'Total Leads', 
      value: totalLeads.toString(), 
      change: '+8.2%', 
      isPositive: true,
      icon: MessageSquare 
    },
    { 
      label: 'Active Listings', 
      value: activeListings.toString(), 
      change: '+2', 
      isPositive: true,
      icon: Building2 
    },
    { 
      label: 'Portfolio Value', 
      value: `$${(totalValue / 1000000).toFixed(1)}M`, 
      change: '+5.3%', 
      isPositive: true,
      icon: DollarSign 
    },
  ];

  const topProperties = [...properties]
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);

  return (
    <DashboardLayout type="dealer">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-display text-foreground">Analytics</h1>
          <p className="text-muted-foreground">Track your property performance</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className="w-8 h-8 text-gold" />
                <div className={`flex items-center gap-1 text-sm ${
                  stat.isPositive ? 'text-emerald-500' : 'text-red-500'
                }`}>
                  {stat.isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {stat.change}
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Charts Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card p-6 rounded-xl">
            <h3 className="font-semibold text-foreground mb-4">Views Over Time</h3>
            <div className="h-64 flex items-center justify-center border border-dashed border-border rounded-lg">
              <div className="text-center">
                <Eye className="w-10 h-10 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Views chart placeholder</p>
                <p className="text-xs text-muted-foreground">Connect backend for real data</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-xl">
            <h3 className="font-semibold text-foreground mb-4">Lead Conversion</h3>
            <div className="h-64 flex items-center justify-center border border-dashed border-border rounded-lg">
              <div className="text-center">
                <MessageSquare className="w-10 h-10 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Conversion chart placeholder</p>
                <p className="text-xs text-muted-foreground">Connect backend for real data</p>
              </div>
            </div>
          </div>
        </div>

        {/* Top Performing Properties */}
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold text-foreground">Top Performing Properties</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">Property</th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">Views</th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">Leads</th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">Conversion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {topProperties.map((property) => (
                  <tr key={property.id} className="hover:bg-muted/30 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={property.images[0]}
                          alt={property.title}
                          className="w-10 h-10 object-cover rounded-lg"
                        />
                        <span className="font-medium text-foreground text-sm">{property.title}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">{property.views.toLocaleString()}</td>
                    <td className="p-4 text-sm text-muted-foreground">{property.inquiries}</td>
                    <td className="p-4 text-sm text-emerald-500">
                      {property.views > 0 ? ((property.inquiries / property.views) * 100).toFixed(1) : 0}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
