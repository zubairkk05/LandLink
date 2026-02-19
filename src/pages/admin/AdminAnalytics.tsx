import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Eye, Users, Building2, DollarSign, BarChart3, PieChart } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { getProperties, getDealers, getLeads } from '@/data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart as RechartsPie, Pie } from 'recharts';

export default function AdminAnalytics() {
  const [stats, setStats] = useState({
    totalViews: 0,
    totalListings: 0,
    totalDealers: 0,
    totalLeads: 0,
    activeListings: 0,
    pendingListings: 0,
    verifiedDealers: 0,
    revenue: 0,
  });

  const [planDistribution, setPlanDistribution] = useState<{ name: string; value: number; color: string }[]>([]);
  const [propertyTypes, setPropertyTypes] = useState<{ name: string; count: number }[]>([]);

  useEffect(() => {
    const properties = getProperties();
    const dealers = getDealers();
    const leads = getLeads();

    setStats({
      totalViews: properties.reduce((sum, p) => sum + p.views, 0),
      totalListings: properties.length,
      totalDealers: dealers.length,
      totalLeads: leads.length,
      activeListings: properties.filter(p => p.status === 'active').length,
      pendingListings: properties.filter(p => p.status === 'pending').length,
      verifiedDealers: dealers.filter(d => d.verified).length,
      revenue: dealers.reduce((sum, d) => {
        const planPrices = { free: 0, starter: 49, professional: 149, enterprise: 499 };
        return sum + planPrices[d.plan];
      }, 0),
    });

    // Plan distribution
    const planCounts = dealers.reduce((acc, d) => {
      acc[d.plan] = (acc[d.plan] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    setPlanDistribution([
      { name: 'Free', value: planCounts.free || 0, color: 'hsl(var(--muted-foreground))' },
      { name: 'Starter', value: planCounts.starter || 0, color: 'hsl(210, 100%, 60%)' },
      { name: 'Professional', value: planCounts.professional || 0, color: 'hsl(var(--gold))' },
      { name: 'Enterprise', value: planCounts.enterprise || 0, color: 'hsl(var(--emerald))' },
    ]);

    // Property types
    const typeCounts = properties.reduce((acc, p) => {
      acc[p.type] = (acc[p.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    setPropertyTypes(Object.entries(typeCounts).map(([name, count]) => ({ name, count })));
  }, []);

  // Mock trend data
  const viewsTrend = [
    { date: 'Jan', views: 12000 },
    { date: 'Feb', views: 15000 },
    { date: 'Mar', views: 18500 },
    { date: 'Apr', views: 22000 },
    { date: 'May', views: 28000 },
    { date: 'Jun', views: 32000 },
  ];

  const leadsTrend = [
    { date: 'Jan', leads: 120 },
    { date: 'Feb', leads: 145 },
    { date: 'Mar', leads: 180 },
    { date: 'Apr', leads: 210 },
    { date: 'May', leads: 280 },
    { date: 'Jun', leads: 340 },
  ];

  const statCards = [
    { label: 'Total Views', value: stats.totalViews.toLocaleString(), icon: Eye, trend: '+18%', trendUp: true, color: 'text-blue-500' },
    { label: 'Total Listings', value: stats.totalListings, icon: Building2, trend: '+12%', trendUp: true, color: 'text-emerald-500' },
    { label: 'Total Dealers', value: stats.totalDealers, icon: Users, trend: '+8%', trendUp: true, color: 'text-gold' },
    { label: 'Monthly Revenue', value: `$${stats.revenue.toLocaleString()}`, icon: DollarSign, trend: '+24%', trendUp: true, color: 'text-purple-500' },
  ];

  return (
    <DashboardLayout type="admin">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-display text-foreground">Platform Analytics</h1>
          <p className="text-sm text-muted-foreground mt-1">Monitor platform performance and growth metrics</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat) => (
            <div key={stat.label} className="glass-card p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
                <div className={`flex items-center gap-1 text-sm ${stat.trendUp ? 'text-emerald-500' : 'text-red-500'}`}>
                  {stat.trendUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {stat.trend}
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Views Trend */}
          <div className="glass-card rounded-xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-5 h-5 text-gold" />
              <h2 className="font-semibold">Views Trend</h2>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={viewsTrend}>
                  <defs>
                    <linearGradient id="viewsGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--gold))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--gold))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="views"
                    stroke="hsl(var(--gold))"
                    fill="url(#viewsGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Leads Trend */}
          <div className="glass-card rounded-xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              <h2 className="font-semibold">Leads Generated</h2>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={leadsTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="leads" fill="hsl(var(--emerald))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Plan Distribution */}
          <div className="glass-card rounded-xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <PieChart className="w-5 h-5 text-gold" />
              <h2 className="font-semibold">Plan Distribution</h2>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPie>
                  <Pie
                    data={planDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {planDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RechartsPie>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Property Types */}
          <div className="glass-card rounded-xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <Building2 className="w-5 h-5 text-blue-500" />
              <h2 className="font-semibold">Property Types</h2>
            </div>
            <div className="space-y-3">
              {propertyTypes.map((type) => (
                <div key={type.name} className="flex items-center justify-between">
                  <span className="text-sm capitalize">{type.name}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-gold to-emerald-500 rounded-full"
                        style={{ width: `${(type.count / stats.totalListings) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium w-6">{type.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="glass-card rounded-xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-5 h-5 text-purple-500" />
              <h2 className="font-semibold">Quick Stats</h2>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                <span className="text-sm text-muted-foreground">Active Listings</span>
                <span className="font-semibold">{stats.activeListings}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                <span className="text-sm text-muted-foreground">Pending Approval</span>
                <span className="font-semibold text-yellow-500">{stats.pendingListings}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                <span className="text-sm text-muted-foreground">Verified Dealers</span>
                <span className="font-semibold text-emerald-500">{stats.verifiedDealers}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                <span className="text-sm text-muted-foreground">Total Leads</span>
                <span className="font-semibold">{stats.totalLeads}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
