import { useState, useEffect } from 'react';
import { 
  Search, Phone, Mail, Building2, Clock, User, Users,
  TrendingUp, DollarSign, Calendar, Filter, Download
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { getLeads, getDealers, Lead, Dealer } from '@/data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface CRMStats {
  totalLeads: number;
  newLeads: number;
  qualifiedLeads: number;
  closedDeals: number;
  conversionRate: number;
  totalValue: number;
}

const stages = [
  { id: 'new', label: 'New', color: '#3B82F6' },
  { id: 'contacted', label: 'Contacted', color: '#8B5CF6' },
  { id: 'qualified', label: 'Qualified', color: '#C8A45C' },
  { id: 'closed', label: 'Closed', color: '#10B981' },
];

const COLORS = ['#3B82F6', '#8B5CF6', '#C8A45C', '#10B981'];

export default function AdminCRM() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [dealers, setDealers] = useState<Dealer[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDealer, setFilterDealer] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    setLeads(getLeads());
    setDealers(getDealers());
  }, []);

  const stats: CRMStats = {
    totalLeads: leads.length,
    newLeads: leads.filter(l => l.status === 'new').length,
    qualifiedLeads: leads.filter(l => l.status === 'qualified').length,
    closedDeals: leads.filter(l => l.status === 'closed').length,
    conversionRate: leads.length > 0 ? (leads.filter(l => l.status === 'closed').length / leads.length) * 100 : 0,
    totalValue: leads.filter(l => l.status === 'closed').length * 250000, // Mock value
  };

  const pipelineData = stages.map(stage => ({
    name: stage.label,
    value: leads.filter(l => l.status === stage.id).length,
    color: stage.color,
  }));

  const trendData = [
    { month: 'Jan', leads: 45, closed: 12 },
    { month: 'Feb', leads: 52, closed: 18 },
    { month: 'Mar', leads: 61, closed: 22 },
    { month: 'Apr', leads: 78, closed: 28 },
    { month: 'May', leads: 89, closed: 35 },
    { month: 'Jun', leads: 95, closed: 42 },
  ];

  const dealerPerformance = dealers.map(dealer => ({
    name: dealer.name,
    leads: dealer.totalLeads,
    conversionRate: dealer.totalLeads > 0 ? Math.round((dealer.totalLeads * 0.15) / dealer.totalLeads * 100) : 0,
  }));

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.propertyTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || lead.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <DashboardLayout type="admin">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-serif text-foreground">Platform CRM</h1>
            <p className="text-muted-foreground">Monitor all leads and dealer performance</p>
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="glass-card p-4 rounded-xl">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
              <Users className="w-4 h-4" />
              Total Leads
            </div>
            <div className="text-2xl font-semibold text-foreground">{stats.totalLeads}</div>
          </div>
          <div className="glass-card p-4 rounded-xl">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
              <User className="w-4 h-4" />
              New Leads
            </div>
            <div className="text-2xl font-semibold text-blue-400">{stats.newLeads}</div>
          </div>
          <div className="glass-card p-4 rounded-xl">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
              <Phone className="w-4 h-4" />
              Qualified
            </div>
            <div className="text-2xl font-semibold text-gold">{stats.qualifiedLeads}</div>
          </div>
          <div className="glass-card p-4 rounded-xl">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
              <TrendingUp className="w-4 h-4" />
              Closed
            </div>
            <div className="text-2xl font-semibold text-emerald-400">{stats.closedDeals}</div>
          </div>
          <div className="glass-card p-4 rounded-xl">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
              <TrendingUp className="w-4 h-4" />
              Conversion
            </div>
            <div className="text-2xl font-semibold text-purple-400">{stats.conversionRate.toFixed(1)}%</div>
          </div>
          <div className="glass-card p-4 rounded-xl">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
              <DollarSign className="w-4 h-4" />
              Total Value
            </div>
            <div className="text-2xl font-semibold text-foreground">${(stats.totalValue / 1000000).toFixed(1)}M</div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Lead Trends */}
          <div className="glass-card p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-foreground mb-4">Lead Trends</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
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
                    dataKey="leads" 
                    stroke="#C8A45C" 
                    fill="#C8A45C" 
                    fillOpacity={0.2}
                    name="New Leads"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="closed" 
                    stroke="#10B981" 
                    fill="#10B981" 
                    fillOpacity={0.2}
                    name="Closed Deals"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pipeline Distribution */}
          <div className="glass-card p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-foreground mb-4">Pipeline Distribution</h3>
            <div className="h-64 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pipelineData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pipelineData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-4">
              {pipelineData.map((item, index) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: COLORS[index] }}
                  />
                  <span className="text-sm text-muted-foreground">{item.name} ({item.value})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dealer Performance */}
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-foreground mb-4">Dealer Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Dealer</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Total Leads</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Conversion Rate</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {dealerPerformance.map((dealer) => (
                  <tr key={dealer.name} className="border-b border-border/50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold text-sm font-medium">
                          {dealer.name.charAt(0)}
                        </div>
                        <span className="font-medium text-foreground">{dealer.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-foreground">{dealer.leads}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-emerald-500 rounded-full"
                            style={{ width: `${dealer.conversionRate}%` }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground">{dealer.conversionRate}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        dealer.conversionRate > 20 
                          ? 'bg-emerald-500/20 text-emerald-400' 
                          : dealer.conversionRate > 10 
                          ? 'bg-gold/20 text-gold'
                          : 'bg-red-500/20 text-red-400'
                      }`}>
                        {dealer.conversionRate > 20 ? 'Excellent' : dealer.conversionRate > 10 ? 'Good' : 'Needs Improvement'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Filters and Lead List */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search leads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-background/50"
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {stages.map((stage) => (
                <SelectItem key={stage.id} value={stage.id}>{stage.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* All Leads Table */}
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Lead</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Property</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Contact</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="border-b border-border/50 hover:bg-muted/30">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm font-medium">
                          {lead.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{lead.name}</div>
                          <div className="text-xs text-muted-foreground">{lead.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-gold" />
                        <span className="text-sm text-foreground">{lead.propertyTitle}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{lead.phone}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        lead.status === 'new' ? 'bg-blue-500/20 text-blue-400' :
                        lead.status === 'contacted' ? 'bg-purple-500/20 text-purple-400' :
                        lead.status === 'qualified' ? 'bg-gold/20 text-gold' :
                        'bg-emerald-500/20 text-emerald-400'
                      }`}>
                        {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        {lead.createdAt}
                      </div>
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
