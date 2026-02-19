import { useState, useEffect } from 'react';
import { CreditCard, DollarSign, Users, TrendingUp, CheckCircle, XCircle, Clock, Search, Filter, Download } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getSubscriptions, getDealers, Subscription, Dealer } from '@/data/mockData';
import { cn } from '@/lib/utils';

export default function AdminBilling() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [dealers, setDealers] = useState<Dealer[]>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'cancelled' | 'past_due'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setSubscriptions(getSubscriptions());
    setDealers(getDealers());
  }, []);

  const filteredSubscriptions = subscriptions.filter(sub => {
    const matchesSearch = searchQuery === '' ||
      sub.dealerName.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filter === 'all') return matchesSearch;
    return matchesSearch && sub.status === filter;
  });

  const stats = {
    totalRevenue: subscriptions.reduce((sum, s) => sum + s.amount, 0),
    activeSubscriptions: subscriptions.filter(s => s.status === 'active').length,
    monthlyRecurring: subscriptions.filter(s => s.status === 'active' && s.billingCycle === 'monthly').reduce((sum, s) => sum + s.amount, 0),
    yearlyRecurring: subscriptions.filter(s => s.status === 'active' && s.billingCycle === 'yearly').reduce((sum, s) => sum + s.amount, 0),
  };

  const planCounts = {
    free: dealers.filter(d => d.plan === 'free').length,
    starter: dealers.filter(d => d.plan === 'starter').length,
    professional: dealers.filter(d => d.plan === 'professional').length,
    enterprise: dealers.filter(d => d.plan === 'enterprise').length,
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4 text-emerald" />;
      case 'cancelled': return <XCircle className="w-4 h-4 text-red-500" />;
      case 'past_due': return <Clock className="w-4 h-4 text-yellow-500" />;
      default: return <Clock className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-emerald/10 text-emerald';
      case 'cancelled': return 'bg-red-500/10 text-red-500';
      case 'past_due': return 'bg-yellow-500/10 text-yellow-500';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getPlanColor = (plan: string) => {
    switch (plan) {
      case 'enterprise': return 'bg-purple-500/10 text-purple-500';
      case 'professional': return 'bg-gold/10 text-gold';
      case 'starter': return 'bg-blue-500/10 text-blue-500';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <DashboardLayout type="admin">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-serif font-semibold text-foreground">Billing & Subscriptions</h1>
            <p className="text-muted-foreground mt-1">Manage dealer subscriptions and payments</p>
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </Button>
        </div>

        {/* Revenue Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-foreground">${stats.totalRevenue}</p>
                  <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-emerald" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-foreground">{stats.activeSubscriptions}</p>
                  <p className="text-sm text-muted-foreground">Active Subscriptions</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-foreground">${stats.monthlyRecurring}</p>
                  <p className="text-sm text-muted-foreground">MRR</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-purple-500" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-foreground">${stats.yearlyRecurring * 12}</p>
                  <p className="text-sm text-muted-foreground">ARR</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Plan Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Plan Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(planCounts).map(([plan, count]) => (
                <div key={plan} className="p-4 rounded-xl bg-muted/30 text-center">
                  <p className="text-2xl font-semibold text-foreground">{count}</p>
                  <p className="text-sm text-muted-foreground capitalize">{plan}</p>
                  <div className={cn('mt-2 px-2 py-0.5 rounded-full text-xs inline-block', getPlanColor(plan))}>
                    {plan === 'free' ? '$0' : plan === 'starter' ? '$29' : plan === 'professional' ? '$99' : '$299'}/mo
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by dealer name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-10 pl-10 pr-4 rounded-lg border border-border bg-background"
                />
              </div>
              <div className="flex gap-2">
                {(['all', 'active', 'cancelled', 'past_due'] as const).map((f) => (
                  <Button
                    key={f}
                    variant={filter === f ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilter(f)}
                    className="capitalize"
                  >
                    {f.replace('_', ' ')}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subscriptions Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Dealer</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Plan</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Amount</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Next Billing</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Payment Method</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Last Payment</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSubscriptions.map((subscription) => (
                    <tr key={subscription.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                      <td className="p-4">
                        <p className="font-medium text-foreground">{subscription.dealerName}</p>
                        <p className="text-sm text-muted-foreground">ID: {subscription.dealerId}</p>
                      </td>
                      <td className="p-4">
                        <span className={cn('px-2 py-1 rounded-full text-xs font-medium capitalize', getPlanColor(subscription.plan))}>
                          {subscription.plan}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(subscription.status)}
                          <span className={cn('px-2 py-1 rounded-full text-xs font-medium capitalize', getStatusColor(subscription.status))}>
                            {subscription.status.replace('_', ' ')}
                          </span>
                        </div>
                      </td>
                      <td className="p-4">
                        <p className="font-medium text-foreground">${subscription.amount}</p>
                        <p className="text-xs text-muted-foreground">/{subscription.billingCycle}</p>
                      </td>
                      <td className="p-4 text-muted-foreground">{subscription.nextBillingDate}</td>
                      <td className="p-4 text-muted-foreground">{subscription.paymentMethod || '-'}</td>
                      <td className="p-4">
                        {subscription.lastPayment ? (
                          <div>
                            <p className={cn('text-sm', subscription.lastPayment.status === 'succeeded' ? 'text-emerald' : 'text-red-500')}>
                              ${subscription.lastPayment.amount}
                            </p>
                            <p className="text-xs text-muted-foreground">{subscription.lastPayment.date}</p>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
