import { useEffect, useState } from 'react';
import { Building2, Users, Eye, TrendingUp, CheckCircle, XCircle } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { getProperties, getDealers, Property, Dealer } from '@/data/mockData';

export default function AdminDashboard() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [dealers, setDealers] = useState<Dealer[]>([]);

  useEffect(() => {
    setProperties(getProperties());
    setDealers(getDealers());
  }, []);

  const stats = [
    { label: 'Total Listings', value: properties.length, icon: Building2, color: 'text-emerald-500' },
    { label: 'Active Dealers', value: dealers.length, icon: Users, color: 'text-blue-500' },
    { label: 'Pending Approvals', value: properties.filter(p => p.status === 'pending').length, icon: CheckCircle, color: 'text-gold' },
    { label: 'Total Views', value: properties.reduce((s, p) => s + p.views, 0).toLocaleString(), icon: Eye, color: 'text-purple-500' },
  ];

  return (
    <DashboardLayout type="admin">
      <div className="space-y-6">
        <h1 className="text-2xl font-display text-foreground">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card p-6 rounded-xl">
              <stat.icon className={`w-8 h-8 ${stat.color} mb-4`} />
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card rounded-xl p-4">
            <h2 className="font-semibold mb-4">Recent Listings</h2>
            {properties.slice(0, 4).map(p => (
              <div key={p.id} className="flex items-center gap-3 p-2 hover:bg-muted/30 rounded-lg">
                <img src={p.images[0]} alt="" className="w-10 h-10 rounded object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{p.title}</p>
                  <p className="text-xs text-muted-foreground">{p.location.city}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${p.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-yellow-500/20 text-yellow-400'}`}>{p.status}</span>
              </div>
            ))}
          </div>
          <div className="glass-card rounded-xl p-4">
            <h2 className="font-semibold mb-4">Dealers</h2>
            {dealers.map(d => (
              <div key={d.id} className="flex items-center gap-3 p-2 hover:bg-muted/30 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-semibold">{d.name.charAt(0)}</div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{d.name}</p>
                  <p className="text-xs text-muted-foreground">{d.company}</p>
                </div>
                {d.verified ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <XCircle className="w-4 h-4 text-muted-foreground" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
