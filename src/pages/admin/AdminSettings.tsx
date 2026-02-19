import { useState } from 'react';
import { Save, Globe, Mail, Bell, Shield, Palette, CreditCard, FileText, Image, Settings2 } from 'lucide-react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    // General
    siteName: 'Landlink',
    siteDescription: 'Global Luxury Real Estate Marketplace',
    contactEmail: 'contact@Landlink.com',
    supportEmail: 'support@Landlink.com',
    
    // Features
    enableNewRegistrations: true,
    requireEmailVerification: true,
    requirePhoneVerification: false,
    enableDealerApplications: true,
    autoApproveListings: false,
    enableFeaturedListings: true,
    enableMapView: true,
    enableProjects: true,
    
    // Notifications
    emailNotifications: true,
    smsNotifications: false,
    notifyOnNewDealer: true,
    notifyOnNewListing: true,
    notifyOnNewLead: true,
    
    // Moderation
    reviewBeforePublish: true,
    maxImagesPerListing: 10,
    maxFreeListings: 3,
    featuredDuration: 30,
    
    // Branding
    primaryColor: '#C9A962',
    logoUrl: '',
    faviconUrl: '',
  });

  const handleSave = () => {
    localStorage.setItem('Landlink_settings', JSON.stringify(settings));
    toast.success('Settings saved successfully');
  };

  const updateSetting = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <DashboardLayout type="admin">
      <div className="space-y-6 max-w-4xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-serif font-semibold text-foreground">Platform Settings</h1>
            <p className="text-muted-foreground mt-1">Configure global platform settings</p>
          </div>
          <Button onClick={handleSave} className="gap-2">
            <Save className="w-4 h-4" />
            Save Changes
          </Button>
        </div>

        {/* General Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                <Globe className="w-5 h-5 text-gold" />
              </div>
              <div>
                <CardTitle className="text-lg">General Settings</CardTitle>
                <CardDescription>Basic platform configuration</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Site Name</label>
                <input
                  type="text"
                  value={settings.siteName}
                  onChange={(e) => updateSetting('siteName', e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Site Description</label>
                <input
                  type="text"
                  value={settings.siteDescription}
                  onChange={(e) => updateSetting('siteDescription', e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Contact Email</label>
                <input
                  type="email"
                  value={settings.contactEmail}
                  onChange={(e) => updateSetting('contactEmail', e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Support Email</label>
                <input
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) => updateSetting('supportEmail', e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Feature Toggles */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald/10 flex items-center justify-center">
                <Settings2 className="w-5 h-5 text-emerald" />
              </div>
              <div>
                <CardTitle className="text-lg">Feature Toggles</CardTitle>
                <CardDescription>Enable or disable platform features</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { key: 'enableNewRegistrations', label: 'Enable New Registrations', description: 'Allow new users to sign up' },
              { key: 'requireEmailVerification', label: 'Require Email Verification', description: 'Users must verify email before accessing features' },
              { key: 'requirePhoneVerification', label: 'Require Phone Verification', description: 'Dealers must verify phone number' },
              { key: 'enableDealerApplications', label: 'Enable Dealer Applications', description: 'Allow users to apply as dealers' },
              { key: 'autoApproveListings', label: 'Auto-Approve Listings', description: 'Skip manual review for new listings' },
              { key: 'enableFeaturedListings', label: 'Enable Featured Listings', description: 'Allow dealers to feature their properties' },
              { key: 'enableMapView', label: 'Enable Map View', description: 'Show interactive map on listings page' },
              { key: 'enableProjects', label: 'Enable Projects', description: 'Allow builder/project listings with pre-booking' },
            ].map(({ key, label, description }) => (
              <div key={key} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                <div>
                  <p className="font-medium text-foreground">{label}</p>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
                <Switch
                  checked={settings[key as keyof typeof settings] as boolean}
                  onCheckedChange={(checked) => updateSetting(key, checked)}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Bell className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <CardTitle className="text-lg">Notification Settings</CardTitle>
                <CardDescription>Configure admin notifications</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { key: 'emailNotifications', label: 'Email Notifications', description: 'Receive notifications via email' },
              { key: 'smsNotifications', label: 'SMS Notifications', description: 'Receive notifications via SMS' },
              { key: 'notifyOnNewDealer', label: 'New Dealer Alerts', description: 'Get notified when a new dealer signs up' },
              { key: 'notifyOnNewListing', label: 'New Listing Alerts', description: 'Get notified when a new property is listed' },
              { key: 'notifyOnNewLead', label: 'New Lead Alerts', description: 'Get notified when a lead is generated' },
            ].map(({ key, label, description }) => (
              <div key={key} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                <div>
                  <p className="font-medium text-foreground">{label}</p>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
                <Switch
                  checked={settings[key as keyof typeof settings] as boolean}
                  onCheckedChange={(checked) => updateSetting(key, checked)}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Moderation Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <CardTitle className="text-lg">Moderation & Limits</CardTitle>
                <CardDescription>Content moderation settings</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <p className="font-medium text-foreground">Review Before Publish</p>
                <p className="text-sm text-muted-foreground">All listings require admin approval</p>
              </div>
              <Switch
                checked={settings.reviewBeforePublish}
                onCheckedChange={(checked) => updateSetting('reviewBeforePublish', checked)}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div>
                <label className="block text-sm font-medium mb-2">Max Images per Listing</label>
                <input
                  type="number"
                  value={settings.maxImagesPerListing}
                  onChange={(e) => updateSetting('maxImagesPerListing', parseInt(e.target.value))}
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Max Free Listings</label>
                <input
                  type="number"
                  value={settings.maxFreeListings}
                  onChange={(e) => updateSetting('maxFreeListings', parseInt(e.target.value))}
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Featured Duration (days)</label>
                <input
                  type="number"
                  value={settings.featuredDuration}
                  onChange={(e) => updateSetting('featuredDuration', parseInt(e.target.value))}
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Branding */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-pink-500/10 flex items-center justify-center">
                <Palette className="w-5 h-5 text-pink-500" />
              </div>
              <div>
                <CardTitle className="text-lg">Branding</CardTitle>
                <CardDescription>Customize platform appearance</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Primary Color</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={settings.primaryColor}
                    onChange={(e) => updateSetting('primaryColor', e.target.value)}
                    className="w-10 h-10 rounded-lg border border-border cursor-pointer"
                  />
                  <input
                    type="text"
                    value={settings.primaryColor}
                    onChange={(e) => updateSetting('primaryColor', e.target.value)}
                    className="flex-1 h-10 px-3 rounded-lg border border-border bg-background"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Logo URL</label>
                <input
                  type="text"
                  value={settings.logoUrl}
                  onChange={(e) => updateSetting('logoUrl', e.target.value)}
                  placeholder="https://example.com/logo.png"
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Favicon URL</label>
                <input
                  type="text"
                  value={settings.faviconUrl}
                  onChange={(e) => updateSetting('faviconUrl', e.target.value)}
                  placeholder="https://example.com/favicon.ico"
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSave} size="lg" className="gap-2">
            <Save className="w-4 h-4" />
            Save All Changes
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
