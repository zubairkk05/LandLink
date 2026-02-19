import { useState } from 'react';
import { Check, CreditCard, Download, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 49,
    features: [
      '10 Property Listings',
      'Basic Analytics',
      'Email Support',
      'Standard Visibility',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 149,
    featured: true,
    features: [
      '50 Property Listings',
      'Advanced Analytics',
      'Priority Support',
      'Featured Listings',
      'Lead Management CRM',
      'Virtual Tour Integration',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 399,
    features: [
      'Unlimited Listings',
      'Full Analytics Suite',
      '24/7 Phone Support',
      'Premium Featured Listings',
      'Advanced CRM',
      'Multi-agent Support',
      'API Access',
      'Custom Branding',
    ],
  },
];

const invoices = [
  { id: '1', date: '2024-02-01', amount: 149, status: 'paid' },
  { id: '2', date: '2024-01-01', amount: 149, status: 'paid' },
  { id: '3', date: '2023-12-01', amount: 149, status: 'paid' },
];

export default function DealerBilling() {
  const { toast } = useToast();
  const [currentPlan, setCurrentPlan] = useState('professional');

  const handleUpgrade = (planId: string) => {
    setCurrentPlan(planId);
    localStorage.setItem('Landlink_plan', planId);
    toast({
      title: 'Plan updated',
      description: `You've been upgraded to the ${plans.find(p => p.id === planId)?.name} plan.`,
    });
  };

  return (
    <DashboardLayout type="dealer">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-display text-foreground">Billing & Subscription</h1>
          <p className="text-muted-foreground">Manage your subscription and billing details</p>
        </div>

        {/* Current Plan */}
        <div className="glass-card p-6 rounded-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Current Plan</p>
              <p className="text-xl font-semibold text-foreground">
                {plans.find(p => p.id === currentPlan)?.name}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Monthly billing</p>
              <p className="text-2xl font-bold text-gold">
                ${plans.find(p => p.id === currentPlan)?.price}/mo
              </p>
            </div>
          </div>
        </div>

        {/* Plans */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Available Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={cn(
                  'glass-card p-6 rounded-xl relative',
                  plan.featured && 'ring-2 ring-gold',
                  currentPlan === plan.id && 'bg-gold/5'
                )}
              >
                {plan.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-background text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-foreground">${plan.price}</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={currentPlan === plan.id ? 'outline' : plan.featured ? 'emerald' : 'default'}
                  className="w-full"
                  disabled={currentPlan === plan.id}
                  onClick={() => handleUpgrade(plan.id)}
                >
                  {currentPlan === plan.id ? 'Current Plan' : 'Upgrade'}
                  {currentPlan !== plan.id && <ArrowRight className="w-4 h-4 ml-2" />}
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Method */}
        <div className="glass-card p-6 rounded-xl">
          <h2 className="text-lg font-semibold text-foreground mb-4">Payment Method</h2>
          <div className="flex items-center gap-4 p-4 border border-border rounded-lg">
            <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-foreground">•••• •••• •••• 4242</p>
              <p className="text-sm text-muted-foreground">Expires 12/26</p>
            </div>
            <Button variant="ghost" size="sm">Update</Button>
          </div>
        </div>

        {/* Invoices */}
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="p-4 border-b border-border">
            <h2 className="font-semibold text-foreground">Billing History</h2>
          </div>
          <div className="divide-y divide-border">
            {invoices.map((invoice) => (
              <div key={invoice.id} className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors">
                <div>
                  <p className="font-medium text-foreground">Invoice #{invoice.id}</p>
                  <p className="text-sm text-muted-foreground">{invoice.date}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-emerald-500 capitalize">{invoice.status}</span>
                  <span className="font-medium text-foreground">${invoice.amount}</span>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
