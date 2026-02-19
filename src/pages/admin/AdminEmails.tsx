import { useState } from 'react';
import { 
  Mail, Plus, Edit2, Trash2, Save, Eye, Send,
  FileText, Users, Bell, CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { useToast } from '@/hooks/use-toast';

interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  trigger: 'manual' | 'new_lead' | 'listing_approved' | 'listing_rejected' | 'verification' | 'welcome';
  isActive: boolean;
  lastModified: string;
}

interface AutomationRule {
  id: string;
  name: string;
  trigger: string;
  templateId: string;
  delay: number;
  isActive: boolean;
}

const defaultTemplates: EmailTemplate[] = [
  {
    id: '1',
    name: 'Welcome Email',
    subject: 'Welcome to Landlink - Your Journey Begins!',
    body: `Dear {name},

Welcome to Landlink! We're thrilled to have you join our exclusive community of luxury property enthusiasts.

As a member, you now have access to:
• Premium property listings worldwide
• Personalized property recommendations
• Direct contact with verified dealers
• Market insights and investment tips

Start exploring your dream property today!

Best regards,
The Landlink Team`,
    trigger: 'welcome',
    isActive: true,
    lastModified: '2024-02-20',
  },
  {
    id: '2',
    name: 'New Lead Notification',
    subject: 'New Inquiry for {propertyTitle}',
    body: `Hello {dealerName},

Great news! You have received a new inquiry for your listing:

Property: {propertyTitle}
From: {leadName}
Email: {leadEmail}
Phone: {leadPhone}

Message:
{leadMessage}

Log in to your dashboard to respond and manage this lead.

Best regards,
Landlink Platform`,
    trigger: 'new_lead',
    isActive: true,
    lastModified: '2024-02-18',
  },
  {
    id: '3',
    name: 'Listing Approved',
    subject: 'Your Listing Has Been Approved! 🎉',
    body: `Hello {dealerName},

Congratulations! Your property listing has been approved and is now live on Landlink.

Property: {propertyTitle}
Status: Active

Your listing is now visible to thousands of potential buyers. You can manage your listing from your dealer dashboard.

Tips to maximize visibility:
• Add more high-quality photos
• Complete all property details
• Consider boosting for featured placement

Best regards,
The Landlink Team`,
    trigger: 'listing_approved',
    isActive: true,
    lastModified: '2024-02-15',
  },
  {
    id: '4',
    name: 'Listing Rejected',
    subject: 'Action Required: Listing Review',
    body: `Hello {dealerName},

We've reviewed your property listing and unfortunately, it requires some modifications before it can be published.

Property: {propertyTitle}
Status: Needs Revision

Common reasons for revision:
• Incomplete property information
• Image quality issues
• Pricing discrepancies

Please update your listing and resubmit for review.

If you have any questions, our support team is here to help.

Best regards,
The Landlink Team`,
    trigger: 'listing_rejected',
    isActive: true,
    lastModified: '2024-02-15',
  },
  {
    id: '5',
    name: 'Dealer Verification',
    subject: 'Your Account Has Been Verified ✓',
    body: `Hello {dealerName},

Congratulations! Your dealer account has been verified.

You now have access to:
• Verified badge on all your listings
• Priority support
• Enhanced visibility in search results
• Access to premium features

Thank you for completing the verification process. We're excited to have you as a trusted partner.

Best regards,
The Landlink Team`,
    trigger: 'verification',
    isActive: true,
    lastModified: '2024-02-10',
  },
];

const defaultAutomations: AutomationRule[] = [
  {
    id: '1',
    name: 'Welcome new users',
    trigger: 'user_signup',
    templateId: '1',
    delay: 0,
    isActive: true,
  },
  {
    id: '2',
    name: 'Notify dealers of new leads',
    trigger: 'new_lead',
    templateId: '2',
    delay: 0,
    isActive: true,
  },
  {
    id: '3',
    name: 'Listing approval notification',
    trigger: 'listing_approved',
    templateId: '3',
    delay: 0,
    isActive: true,
  },
];

export default function AdminEmails() {
  const { toast } = useToast();
  const [templates, setTemplates] = useState<EmailTemplate[]>(defaultTemplates);
  const [automations, setAutomations] = useState<AutomationRule[]>(defaultAutomations);
  const [editingTemplate, setEditingTemplate] = useState<EmailTemplate | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState<EmailTemplate | null>(null);
  const [activeTab, setActiveTab] = useState<'templates' | 'automations'>('templates');

  const triggers = [
    { value: 'manual', label: 'Manual Send' },
    { value: 'new_lead', label: 'New Lead Received' },
    { value: 'listing_approved', label: 'Listing Approved' },
    { value: 'listing_rejected', label: 'Listing Rejected' },
    { value: 'verification', label: 'Account Verified' },
    { value: 'welcome', label: 'User Signup' },
  ];

  const saveTemplate = () => {
    if (!editingTemplate) return;
    
    if (editingTemplate.id) {
      setTemplates(templates.map(t => t.id === editingTemplate.id ? editingTemplate : t));
    } else {
      setTemplates([...templates, { ...editingTemplate, id: Date.now().toString(), lastModified: new Date().toISOString().split('T')[0] }]);
    }
    
    setEditingTemplate(null);
    toast({
      title: 'Template Saved',
      description: 'Email template has been saved successfully.',
    });
  };

  const deleteTemplate = (id: string) => {
    setTemplates(templates.filter(t => t.id !== id));
    toast({
      title: 'Template Deleted',
      description: 'Email template has been removed.',
    });
  };

  const toggleTemplateActive = (id: string) => {
    setTemplates(templates.map(t => 
      t.id === id ? { ...t, isActive: !t.isActive } : t
    ));
  };

  const toggleAutomation = (id: string) => {
    setAutomations(automations.map(a => 
      a.id === id ? { ...a, isActive: !a.isActive } : a
    ));
    toast({
      title: 'Automation Updated',
      description: 'Automation rule has been updated.',
    });
  };

  const sendTestEmail = (template: EmailTemplate) => {
    toast({
      title: 'Test Email Sent',
      description: `Test email "${template.subject}" sent to admin@Landlink.com`,
    });
  };

  return (
    <DashboardLayout type="admin">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-serif text-foreground">Email Management</h1>
            <p className="text-muted-foreground">Manage templates and automated emails</p>
          </div>
          <Button 
            variant="emerald" 
            className="gap-2"
            onClick={() => setEditingTemplate({
              id: '',
              name: '',
              subject: '',
              body: '',
              trigger: 'manual',
              isActive: true,
              lastModified: new Date().toISOString().split('T')[0],
            })}
          >
            <Plus className="w-4 h-4" />
            New Template
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-4 rounded-xl">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
              <FileText className="w-4 h-4" />
              Templates
            </div>
            <div className="text-2xl font-semibold text-foreground">{templates.length}</div>
          </div>
          <div className="glass-card p-4 rounded-xl">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
              <CheckCircle className="w-4 h-4" />
              Active
            </div>
            <div className="text-2xl font-semibold text-emerald-400">
              {templates.filter(t => t.isActive).length}
            </div>
          </div>
          <div className="glass-card p-4 rounded-xl">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
              <Bell className="w-4 h-4" />
              Automations
            </div>
            <div className="text-2xl font-semibold text-foreground">{automations.length}</div>
          </div>
          <div className="glass-card p-4 rounded-xl">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
              <Send className="w-4 h-4" />
              Sent Today
            </div>
            <div className="text-2xl font-semibold text-gold">127</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-border">
          <button
            onClick={() => setActiveTab('templates')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'templates' 
                ? 'border-gold text-gold' 
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Email Templates
          </button>
          <button
            onClick={() => setActiveTab('automations')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'automations' 
                ? 'border-gold text-gold' 
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            Automation Rules
          </button>
        </div>

        {activeTab === 'templates' && (
          <div className="grid gap-4">
            {templates.map((template) => (
              <div key={template.id} className="glass-card p-6 rounded-xl">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Mail className="w-5 h-5 text-gold" />
                      <h3 className="font-semibold text-foreground">{template.name}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${
                        template.isActive 
                          ? 'bg-emerald-500/20 text-emerald-400' 
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {template.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{template.subject}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>Trigger: {triggers.find(t => t.value === template.trigger)?.label}</span>
                      <span>Modified: {template.lastModified}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={template.isActive}
                      onCheckedChange={() => toggleTemplateActive(template.id)}
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setPreviewTemplate(template);
                        setIsPreviewOpen(true);
                      }}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => sendTestEmail(template)}
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingTemplate(template)}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-400 hover:text-red-300"
                      onClick={() => deleteTemplate(template.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'automations' && (
          <div className="glass-card rounded-xl overflow-hidden">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Rule Name</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Trigger</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Template</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Delay</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {automations.map((automation) => (
                  <tr key={automation.id} className="border-b border-border/50">
                    <td className="py-3 px-4 font-medium text-foreground">{automation.name}</td>
                    <td className="py-3 px-4 text-muted-foreground">
                      {triggers.find(t => t.value === automation.trigger)?.label || automation.trigger}
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">
                      {templates.find(t => t.id === automation.templateId)?.name || 'Unknown'}
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">
                      {automation.delay === 0 ? 'Immediate' : `${automation.delay} min`}
                    </td>
                    <td className="py-3 px-4">
                      <Switch
                        checked={automation.isActive}
                        onCheckedChange={() => toggleAutomation(automation.id)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Edit Template Dialog */}
        <Dialog open={!!editingTemplate} onOpenChange={() => setEditingTemplate(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingTemplate?.id ? 'Edit Template' : 'New Template'}
              </DialogTitle>
            </DialogHeader>
            {editingTemplate && (
              <div className="space-y-4 mt-4">
                <div>
                  <label className="text-sm font-medium">Template Name</label>
                  <Input
                    value={editingTemplate.name}
                    onChange={(e) => setEditingTemplate({ ...editingTemplate, name: e.target.value })}
                    placeholder="e.g., Welcome Email"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Trigger</label>
                  <Select
                    value={editingTemplate.trigger}
                    onValueChange={(value) => setEditingTemplate({ ...editingTemplate, trigger: value as EmailTemplate['trigger'] })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {triggers.map((trigger) => (
                        <SelectItem key={trigger.value} value={trigger.value}>
                          {trigger.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Subject</label>
                  <Input
                    value={editingTemplate.subject}
                    onChange={(e) => setEditingTemplate({ ...editingTemplate, subject: e.target.value })}
                    placeholder="Email subject line..."
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Body</label>
                  <Textarea
                    value={editingTemplate.body}
                    onChange={(e) => setEditingTemplate({ ...editingTemplate, body: e.target.value })}
                    placeholder="Email body content..."
                    rows={12}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Available variables: {'{name}'}, {'{dealerName}'}, {'{propertyTitle}'}, {'{leadEmail}'}, {'{leadPhone}'}
                  </p>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setEditingTemplate(null)}>
                    Cancel
                  </Button>
                  <Button variant="emerald" onClick={saveTemplate}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Template
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Preview Dialog */}
        <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Email Preview</DialogTitle>
            </DialogHeader>
            {previewTemplate && (
              <div className="mt-4 p-6 bg-white rounded-lg border">
                <div className="border-b pb-4 mb-4">
                  <p className="text-sm text-gray-500">Subject:</p>
                  <p className="font-medium text-gray-900">{previewTemplate.subject}</p>
                </div>
                <div className="whitespace-pre-wrap text-gray-700">
                  {previewTemplate.body}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
