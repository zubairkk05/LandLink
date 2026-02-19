import { useState, useEffect } from 'react';
import { Search, CheckCircle, XCircle, MoreHorizontal, Users, Shield, Mail, Phone, Building2, Edit2, Save, X } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { getDealers, saveDealers, Dealer } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const PLAN_LIMITS = {
  free: { listings: 1, featured: 0, name: 'Free' },
  starter: { listings: 5, featured: 1, name: 'Starter' },
  professional: { listings: 25, featured: 5, name: 'Professional' },
  enterprise: { listings: -1, featured: -1, name: 'Enterprise' }, // -1 = unlimited
};

interface DealerWithLimits extends Dealer {
  listingLimit?: number;
  featuredLimit?: number;
}

export default function AdminDealers() {
  const [dealers, setDealers] = useState<DealerWithLimits[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDealer, setSelectedDealer] = useState<DealerWithLimits | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const loadedDealers = getDealers().map(d => ({
      ...d,
      listingLimit: d.listingLimit ?? PLAN_LIMITS[d.plan].listings,
      featuredLimit: d.featuredLimit ?? PLAN_LIMITS[d.plan].featured,
    }));
    setDealers(loadedDealers);
  }, []);

  const filteredDealers = dealers.filter(d =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleVerification = (id: string) => {
    const updated = dealers.map(d => d.id === id ? { ...d, verified: !d.verified } : d);
    setDealers(updated);
    saveDealers(updated);
    const dealer = updated.find(d => d.id === id);
    toast({
      title: dealer?.verified ? 'Dealer Verified' : 'Verification Removed',
      description: `${dealer?.name}'s verification status has been updated.`,
    });
  };

  const updateDealerPlan = (id: string, plan: Dealer['plan']) => {
    const updated = dealers.map(d => d.id === id ? {
      ...d,
      plan,
      listingLimit: PLAN_LIMITS[plan].listings,
      featuredLimit: PLAN_LIMITS[plan].featured,
    } : d);
    setDealers(updated);
    saveDealers(updated);
    toast({
      title: 'Plan Updated',
      description: `Dealer plan changed to ${PLAN_LIMITS[plan].name}.`,
    });
  };

  const saveCustomLimits = () => {
    if (!selectedDealer) return;
    const updated = dealers.map(d => d.id === selectedDealer.id ? selectedDealer : d);
    setDealers(updated);
    saveDealers(updated);
    setIsEditOpen(false);
    toast({
      title: 'Limits Updated',
      description: `Custom limits saved for ${selectedDealer.name}.`,
    });
  };

  const getPlanBadge = (plan: Dealer['plan']) => {
    const styles = {
      free: 'bg-muted text-muted-foreground',
      starter: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      professional: 'bg-gold/20 text-gold border-gold/30',
      enterprise: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    };
    return <Badge variant="outline" className={styles[plan]}>{PLAN_LIMITS[plan].name}</Badge>;
  };

  const stats = {
    total: dealers.length,
    verified: dealers.filter(d => d.verified).length,
    enterprise: dealers.filter(d => d.plan === 'enterprise').length,
    professional: dealers.filter(d => d.plan === 'professional').length,
  };

  return (
    <DashboardLayout type="admin">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-display text-foreground">Dealer Management</h1>
          <p className="text-sm text-muted-foreground mt-1">Verify dealers and manage subscription tiers</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Dealers', value: stats.total, icon: Users, color: 'text-foreground' },
            { label: 'Verified', value: stats.verified, icon: Shield, color: 'text-emerald-500' },
            { label: 'Enterprise', value: stats.enterprise, icon: Building2, color: 'text-gold' },
            { label: 'Professional', value: stats.professional, icon: CheckCircle, color: 'text-blue-500' },
          ].map(stat => (
            <div key={stat.label} className="glass-card p-4 rounded-xl">
              <stat.icon className={`w-6 h-6 ${stat.color} mb-2`} />
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search dealers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Table */}
        <div className="glass-card rounded-xl overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Dealer</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Limits</TableHead>
                <TableHead>Listings</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDealers.map((dealer) => (
                <TableRow key={dealer.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-semibold">
                        {dealer.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium">{dealer.name}</p>
                        <p className="text-xs text-muted-foreground">{dealer.company}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Mail className="w-3 h-3" /> {dealer.email}
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Phone className="w-3 h-3" /> {dealer.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Select
                      value={dealer.plan}
                      onValueChange={(value) => updateDealerPlan(dealer.id, value as Dealer['plan'])}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="free">Free</SelectItem>
                        <SelectItem value="starter">Starter</SelectItem>
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="enterprise">Enterprise</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <p>Listings: {dealer.listingLimit === -1 ? '∞' : dealer.listingLimit}</p>
                      <p className="text-muted-foreground">Featured: {dealer.featuredLimit === -1 ? '∞' : dealer.featuredLimit}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium">{dealer.listingsCount}</span>
                    <span className="text-muted-foreground">/{dealer.listingLimit === -1 ? '∞' : dealer.listingLimit}</span>
                  </TableCell>
                  <TableCell>
                    {dealer.verified ? (
                      <Badge variant="outline" className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                        <CheckCircle className="w-3 h-3 mr-1" /> Verified
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="bg-muted text-muted-foreground">
                        <XCircle className="w-3 h-3 mr-1" /> Unverified
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => toggleVerification(dealer.id)}>
                          {dealer.verified ? (
                            <><XCircle className="w-4 h-4 mr-2" /> Remove Verification</>
                          ) : (
                            <><CheckCircle className="w-4 h-4 mr-2 text-emerald-500" /> Verify Dealer</>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => { setSelectedDealer(dealer); setIsEditOpen(true); }}>
                          <Edit2 className="w-4 h-4 mr-2" /> Edit Limits
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filteredDealers.length === 0 && (
            <div className="p-12 text-center">
              <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No dealers found</p>
            </div>
          )}
        </div>
      </div>

      {/* Edit Limits Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Dealer Limits</DialogTitle>
          </DialogHeader>
          {selectedDealer && (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-semibold">
                  {selectedDealer.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium">{selectedDealer.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedDealer.company}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <Label>Listing Limit (-1 for unlimited)</Label>
                  <Input
                    type="number"
                    value={selectedDealer.listingLimit}
                    onChange={(e) => setSelectedDealer({
                      ...selectedDealer,
                      listingLimit: parseInt(e.target.value) || 0
                    })}
                  />
                </div>
                <div>
                  <Label>Featured Listing Limit (-1 for unlimited)</Label>
                  <Input
                    type="number"
                    value={selectedDealer.featuredLimit}
                    onChange={(e) => setSelectedDealer({
                      ...selectedDealer,
                      featuredLimit: parseInt(e.target.value) || 0
                    })}
                  />
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditOpen(false)}>Cancel</Button>
            <Button variant="emerald" onClick={saveCustomLimits}>
              <Save className="w-4 h-4 mr-2" /> Save Limits
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
