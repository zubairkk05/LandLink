import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Eye, MessageSquare, TrendingUp, ArrowUpRight } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { getProperties, getLeads, Property, Lead } from '@/data/mockData';

export default function DealerDashboard() {
  const { user } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    const allProperties = getProperties();
    const dealerProperties = allProperties.filter(p => p.dealerId === user?.id || p.dealerId === '2');
    setProperties(dealerProperties);
    
    const allLeads = getLeads();
    setLeads(allLeads);
  }, [user]);

  const totalViews = properties.reduce((sum, p) => sum + p.views, 0);
  const totalInquiries = properties.reduce((sum, p) => sum + p.inquiries, 0);
  const activeListings = properties.filter(p => p.status === 'active').length;

  const stats = [
    { label: 'Active Listings', value: activeListings, icon: Building2, color: 'text-emerald-500' },
    { label: 'Total Views', value: totalViews.toLocaleString(), icon: Eye, color: 'text-blue-500' },
    { label: 'Total Leads', value: totalInquiries, icon: MessageSquare, color: 'text-gold' },
    { label: 'Conversion Rate', value: '3.6%', icon: TrendingUp, color: 'text-purple-500' },
  ];

  return (
    <DashboardLayout type="dealer">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-display text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.name}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
                <ArrowUpRight className="w-4 h-4 text-emerald-500" />
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Recent Properties & Leads */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Properties */}
          <div className="glass-card rounded-xl overflow-hidden">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h2 className="font-semibold text-foreground">Recent Properties</h2>
              <Link to="/dealer/properties" className="text-sm text-gold hover:text-gold/80">
                View all
              </Link>
            </div>
            <div className="divide-y divide-border">
              {properties.slice(0, 4).map((property) => (
                <div key={property.id} className="p-4 flex items-center gap-4 hover:bg-muted/30 transition-colors">
                  <img
                    src={property.images[0]}
                    alt={property.title}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{property.title}</p>
                    <p className="text-sm text-muted-foreground">{property.location.city}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gold">
                      ${property.price.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground">{property.views} views</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Leads */}
          <div className="glass-card rounded-xl overflow-hidden">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h2 className="font-semibold text-foreground">Recent Leads</h2>
              <Link to="/dealer/leads" className="text-sm text-gold hover:text-gold/80">
                View all
              </Link>
            </div>
            <div className="divide-y divide-border">
              {leads.slice(0, 4).map((lead) => (
                <div key={lead.id} className="p-4 hover:bg-muted/30 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-foreground">{lead.name}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      lead.status === 'new' ? 'bg-emerald-500/20 text-emerald-400' :
                      lead.status === 'contacted' ? 'bg-blue-500/20 text-blue-400' :
                      lead.status === 'qualified' ? 'bg-gold/20 text-gold' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      {lead.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{lead.propertyTitle}</p>
                  <p className="text-xs text-muted-foreground mt-1">{lead.createdAt}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Chart Placeholder */}
        <div className="glass-card p-6 rounded-xl">
          <h2 className="font-semibold text-foreground mb-4">Performance Overview</h2>
          <div className="h-64 flex items-center justify-center border border-dashed border-border rounded-lg">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">Analytics chart will be displayed here</p>
              <p className="text-xs text-muted-foreground mt-1">Connect to backend for real data</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function BarChart3(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 3v18h18" />
      <path d="M18 17V9" />
      <path d="M13 17V5" />
      <path d="M8 17v-3" />
    </svg>
  );
}
