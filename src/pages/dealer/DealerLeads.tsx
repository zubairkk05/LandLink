import { useState, useEffect } from 'react';
import { Search, Phone, Mail, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { getLeads, saveLeads, Lead } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

export default function DealerLeads() {
  const { toast } = useToast();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    setLeads(getLeads());
  }, []);

  const updateLeadStatus = (id: string, status: Lead['status']) => {
    const updated = leads.map(lead =>
      lead.id === id ? { ...lead, status } : lead
    );
    setLeads(updated);
    saveLeads(updated);
    toast({
      title: 'Lead updated',
      description: `Lead status changed to ${status}`,
    });
  };

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.propertyTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || lead.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    all: leads.length,
    new: leads.filter(l => l.status === 'new').length,
    contacted: leads.filter(l => l.status === 'contacted').length,
    qualified: leads.filter(l => l.status === 'qualified').length,
    closed: leads.filter(l => l.status === 'closed').length,
  };

  return (
    <DashboardLayout type="dealer">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-display text-foreground">Lead Inbox</h1>
          <p className="text-muted-foreground">Manage your property inquiries</p>
        </div>

        {/* Status Tabs */}
        <div className="flex flex-wrap gap-2">
          {(['all', 'new', 'contacted', 'qualified', 'closed'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filterStatus === status
                  ? 'bg-gold text-background'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)} ({statusCounts[status]})
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search leads..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-background/50"
          />
        </div>

        {/* Leads List */}
        <div className="space-y-4">
          {filteredLeads.map((lead) => (
            <div key={lead.id} className="glass-card p-6 rounded-xl">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-foreground">{lead.name}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      lead.status === 'new' ? 'bg-emerald-500/20 text-emerald-400' :
                      lead.status === 'contacted' ? 'bg-blue-500/20 text-blue-400' :
                      lead.status === 'qualified' ? 'bg-gold/20 text-gold' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      {lead.status}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gold mb-2">{lead.propertyTitle}</p>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      {lead.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      {lead.phone}
                    </span>
                  </div>
                  
                  <div className="flex items-start gap-2 p-3 bg-muted/30 rounded-lg">
                    <MessageSquare className="w-4 h-4 text-muted-foreground mt-0.5" />
                    <p className="text-sm text-muted-foreground">{lead.message}</p>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mt-3">{lead.createdAt}</p>
                </div>

                <div className="flex flex-wrap gap-2 lg:flex-col">
                  {lead.status !== 'contacted' && lead.status !== 'closed' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateLeadStatus(lead.id, 'contacted')}
                    >
                      Mark Contacted
                    </Button>
                  )}
                  {lead.status !== 'qualified' && lead.status !== 'closed' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateLeadStatus(lead.id, 'qualified')}
                    >
                      Mark Qualified
                    </Button>
                  )}
                  {lead.status !== 'closed' && (
                    <Button
                      size="sm"
                      variant="emerald"
                      onClick={() => updateLeadStatus(lead.id, 'closed')}
                    >
                      Close Lead
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {filteredLeads.length === 0 && (
            <div className="glass-card p-12 rounded-xl text-center">
              <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No leads found</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
