import { useState, useEffect } from 'react';
import { Save, Crown, Zap, Building2, Users, Check, Edit2 } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';

interface TierConfig {
  id: string;
  name: string;
  price: number;
  listingLimit: number;
  featuredLimit: number;
  analytics: boolean;
  crmAccess: boolean;
  prioritySupport: boolean;
  customBranding: boolean;
  apiAccess: boolean;
  multiAgent: boolean;
  maxAgents: number;
}

const DEFAULT_TIERS: TierConfig[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    listingLimit: 1,
    featuredLimit: 0,
    analytics: false,
    crmAccess: false,
    prioritySupport: false,
    customBranding: false,
    apiAccess: false,
    multiAgent: false,
    maxAgents: 1,
  },
  {
    id: 'starter',
    name: 'Starter',
    price: 49,
    listingLimit: 5,
    featuredLimit: 1,
    analytics: true,
    crmAccess: false,
    prioritySupport: false,
    customBranding: false,
    apiAccess: false,
    multiAgent: false,
    maxAgents: 1,
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 149,
    listingLimit: 25,
    featuredLimit: 5,
    analytics: true,
    crmAccess: true,
    prioritySupport: true,
    customBranding: false,
    apiAccess: false,
    multiAgent: false,
    maxAgents: 1,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 499,
    listingLimit: -1,
    featuredLimit: -1,
    analytics: true,
    crmAccess: true,
    prioritySupport: true,
    customBranding: true,
    apiAccess: true,
    multiAgent: true,
    maxAgents: 10,
  },
];

export default function AdminTiers() {
  const [tiers, setTiers] = useState<TierConfig[]>([]);
  const [editingTier, setEditingTier] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const stored = localStorage.getItem('Landlink_tiers');
    if (stored) {
      setTiers(JSON.parse(stored));
    } else {
      setTiers(DEFAULT_TIERS);
      localStorage.setItem('Landlink_tiers', JSON.stringify(DEFAULT_TIERS));
    }
  }, []);

  const updateTier = (id: string, updates: Partial<TierConfig>) => {
    const updated = tiers.map(t => t.id === id ? { ...t, ...updates } : t);
    setTiers(updated);
  };

  const saveTiers = () => {
    localStorage.setItem('Landlink_tiers', JSON.stringify(tiers));
    setEditingTier(null);
    toast({
      title: 'Tiers Updated',
      description: 'Subscription tier configurations have been saved.',
    });
  };

  const resetToDefaults = () => {
    setTiers(DEFAULT_TIERS);
    localStorage.setItem('Landlink_tiers', JSON.stringify(DEFAULT_TIERS));
    toast({
      title: 'Tiers Reset',
      description: 'All tiers have been reset to default values.',
    });
  };

  const tierIcons = {
    free: Users,
    starter: Zap,
    professional: Building2,
    enterprise: Crown,
  };

  const tierColors = {
    free: 'border-muted-foreground/30 bg-muted/20',
    starter: 'border-blue-500/30 bg-blue-500/10',
    professional: 'border-gold/30 bg-gold/10',
    enterprise: 'border-emerald-500/30 bg-emerald-500/10',
  };

  const tierAccentColors = {
    free: 'text-muted-foreground',
    starter: 'text-blue-500',
    professional: 'text-gold',
    enterprise: 'text-emerald-500',
  };

  return (
    <DashboardLayout type="admin">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-display text-foreground">Tier Management</h1>
            <p className="text-sm text-muted-foreground mt-1">Configure subscription plans and feature limits</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={resetToDefaults}>Reset to Defaults</Button>
            <Button variant="emerald" onClick={saveTiers}>
              <Save className="w-4 h-4 mr-2" /> Save All Changes
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {tiers.map((tier) => {
            const Icon = tierIcons[tier.id as keyof typeof tierIcons] || Users;
            const isEditing = editingTier === tier.id;
            
            return (
              <div
                key={tier.id}
                className={`rounded-xl border-2 ${tierColors[tier.id as keyof typeof tierColors]} p-6 transition-all`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tierAccentColors[tier.id as keyof typeof tierAccentColors]} bg-current/10`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{tier.name}</h3>
                      {isEditing ? (
                        <div className="flex items-center gap-1">
                          <span className="text-sm text-muted-foreground">$</span>
                          <Input
                            type="number"
                            value={tier.price}
                            onChange={(e) => updateTier(tier.id, { price: parseInt(e.target.value) || 0 })}
                            className="h-6 w-16 text-sm"
                          />
                          <span className="text-sm text-muted-foreground">/mo</span>
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">${tier.price}/mo</p>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setEditingTier(isEditing ? null : tier.id)}
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-4">
                  {/* Listing Limits */}
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Listing Limit (-1 = Unlimited)</Label>
                    <Input
                      type="number"
                      value={tier.listingLimit}
                      onChange={(e) => updateTier(tier.id, { listingLimit: parseInt(e.target.value) })}
                      disabled={!isEditing}
                      className="h-8"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Featured Limit</Label>
                    <Input
                      type="number"
                      value={tier.featuredLimit}
                      onChange={(e) => updateTier(tier.id, { featuredLimit: parseInt(e.target.value) })}
                      disabled={!isEditing}
                      className="h-8"
                    />
                  </div>

                  {tier.multiAgent && (
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">Max Agents</Label>
                      <Input
                        type="number"
                        value={tier.maxAgents}
                        onChange={(e) => updateTier(tier.id, { maxAgents: parseInt(e.target.value) || 1 })}
                        disabled={!isEditing}
                        className="h-8"
                      />
                    </div>
                  )}

                  {/* Feature Toggles */}
                  <div className="pt-4 border-t border-border/50 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Analytics</span>
                      {isEditing ? (
                        <Switch
                          checked={tier.analytics}
                          onCheckedChange={(checked) => updateTier(tier.id, { analytics: checked })}
                        />
                      ) : (
                        tier.analytics ? <Check className="w-4 h-4 text-emerald-500" /> : <span className="text-muted-foreground">—</span>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">CRM Access</span>
                      {isEditing ? (
                        <Switch
                          checked={tier.crmAccess}
                          onCheckedChange={(checked) => updateTier(tier.id, { crmAccess: checked })}
                        />
                      ) : (
                        tier.crmAccess ? <Check className="w-4 h-4 text-emerald-500" /> : <span className="text-muted-foreground">—</span>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Priority Support</span>
                      {isEditing ? (
                        <Switch
                          checked={tier.prioritySupport}
                          onCheckedChange={(checked) => updateTier(tier.id, { prioritySupport: checked })}
                        />
                      ) : (
                        tier.prioritySupport ? <Check className="w-4 h-4 text-emerald-500" /> : <span className="text-muted-foreground">—</span>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Custom Branding</span>
                      {isEditing ? (
                        <Switch
                          checked={tier.customBranding}
                          onCheckedChange={(checked) => updateTier(tier.id, { customBranding: checked })}
                        />
                      ) : (
                        tier.customBranding ? <Check className="w-4 h-4 text-emerald-500" /> : <span className="text-muted-foreground">—</span>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">API Access</span>
                      {isEditing ? (
                        <Switch
                          checked={tier.apiAccess}
                          onCheckedChange={(checked) => updateTier(tier.id, { apiAccess: checked })}
                        />
                      ) : (
                        tier.apiAccess ? <Check className="w-4 h-4 text-emerald-500" /> : <span className="text-muted-foreground">—</span>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Multi-Agent</span>
                      {isEditing ? (
                        <Switch
                          checked={tier.multiAgent}
                          onCheckedChange={(checked) => updateTier(tier.id, { multiAgent: checked })}
                        />
                      ) : (
                        tier.multiAgent ? <Check className="w-4 h-4 text-emerald-500" /> : <span className="text-muted-foreground">—</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
