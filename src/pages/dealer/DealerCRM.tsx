import { useState, useEffect } from 'react';
import { 
  Search, Phone, Mail, MessageSquare, Calendar, Plus,
  User, Building2, Clock, CheckCircle, AlertCircle, 
  ArrowRight, Send, Trash2, Edit2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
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
import { getLeads, saveLeads, Lead } from '@/data/mockData';
import { useToast } from '@/hooks/use-toast';

interface CRMContact extends Lead {
  stage: 'lead' | 'prospect' | 'negotiation' | 'closed-won' | 'closed-lost';
  notes: string[];
  nextFollowUp?: string;
  assignedTo?: string;
  value?: number;
  lastContact?: string;
}

interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
}

const defaultTemplates: EmailTemplate[] = [
  {
    id: '1',
    name: 'Initial Contact',
    subject: 'Thank you for your interest in {propertyTitle}',
    body: 'Dear {name},\n\nThank you for reaching out regarding {propertyTitle}. I would love to schedule a viewing at your convenience.\n\nPlease let me know your preferred date and time.\n\nBest regards,\n{dealerName}',
  },
  {
    id: '2',
    name: 'Follow Up',
    subject: 'Following up on {propertyTitle}',
    body: 'Dear {name},\n\nI wanted to follow up on our previous conversation about {propertyTitle}.\n\nAre you still interested in scheduling a viewing?\n\nBest regards,\n{dealerName}',
  },
  {
    id: '3',
    name: 'Price Update',
    subject: 'Price Update: {propertyTitle}',
    body: 'Dear {name},\n\nI wanted to inform you about a price update on {propertyTitle}.\n\nThe new asking price is now {price}. This is a great opportunity!\n\nLet me know if you would like to discuss.\n\nBest regards,\n{dealerName}',
  },
];

const stages = [
  { id: 'lead', label: 'Lead', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  { id: 'prospect', label: 'Prospect', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
  { id: 'negotiation', label: 'Negotiation', color: 'bg-gold/20 text-gold border-gold/30' },
  { id: 'closed-won', label: 'Closed Won', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
  { id: 'closed-lost', label: 'Closed Lost', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
];

export default function DealerCRM() {
  const { toast } = useToast();
  const [contacts, setContacts] = useState<CRMContact[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStage, setSelectedStage] = useState<string>('all');
  const [selectedContact, setSelectedContact] = useState<CRMContact | null>(null);
  const [emailDialogOpen, setEmailDialogOpen] = useState(false);
  const [noteDialogOpen, setNoteDialogOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [emailContent, setEmailContent] = useState({ subject: '', body: '' });
  const [newNote, setNewNote] = useState('');

  useEffect(() => {
    const leads = getLeads();
    // Convert leads to CRM contacts
    const crmContacts: CRMContact[] = leads.map(lead => ({
      ...lead,
      stage: lead.status === 'new' ? 'lead' : 
             lead.status === 'contacted' ? 'prospect' :
             lead.status === 'qualified' ? 'negotiation' :
             lead.status === 'closed' ? 'closed-won' : 'lead',
      notes: [],
      value: Math.floor(Math.random() * 500000) + 100000,
    }));
    setContacts(crmContacts);
  }, []);

  const updateContactStage = (contactId: string, newStage: CRMContact['stage']) => {
    const updated = contacts.map(c => 
      c.id === contactId ? { ...c, stage: newStage } : c
    );
    setContacts(updated);
    
    // Also update the underlying leads
    const leads = getLeads();
    const statusMap: Record<string, Lead['status']> = {
      'lead': 'new',
      'prospect': 'contacted',
      'negotiation': 'qualified',
      'closed-won': 'closed',
      'closed-lost': 'closed',
    };
    const updatedLeads = leads.map(l => 
      l.id === contactId ? { ...l, status: statusMap[newStage] } : l
    );
    saveLeads(updatedLeads);
    
    toast({
      title: 'Stage Updated',
      description: `Contact moved to ${stages.find(s => s.id === newStage)?.label}`,
    });
  };

  const addNote = (contactId: string) => {
    if (!newNote.trim()) return;
    
    const updated = contacts.map(c => 
      c.id === contactId ? { 
        ...c, 
        notes: [...(c.notes || []), `${new Date().toLocaleDateString()}: ${newNote}`],
        lastContact: new Date().toISOString(),
      } : c
    );
    setContacts(updated);
    setNewNote('');
    setNoteDialogOpen(false);
    
    toast({
      title: 'Note Added',
      description: 'Your note has been saved.',
    });
  };

  const sendEmail = () => {
    if (!selectedContact || !emailContent.subject || !emailContent.body) return;
    
    // Simulate sending email
    const updatedContacts = contacts.map(c => 
      c.id === selectedContact.id ? { 
        ...c, 
        notes: [...(c.notes || []), `${new Date().toLocaleDateString()}: Email sent - "${emailContent.subject}"`],
        lastContact: new Date().toISOString(),
      } : c
    );
    setContacts(updatedContacts);
    setEmailDialogOpen(false);
    setEmailContent({ subject: '', body: '' });
    
    toast({
      title: 'Email Sent',
      description: `Email sent to ${selectedContact.email}`,
    });
  };

  const applyTemplate = (templateId: string) => {
    const template = defaultTemplates.find(t => t.id === templateId);
    if (template && selectedContact) {
      setEmailContent({
        subject: template.subject
          .replace('{propertyTitle}', selectedContact.propertyTitle)
          .replace('{name}', selectedContact.name),
        body: template.body
          .replace('{propertyTitle}', selectedContact.propertyTitle)
          .replace('{name}', selectedContact.name)
          .replace('{dealerName}', 'Your Name'),
      });
    }
  };

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.propertyTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStage = selectedStage === 'all' || contact.stage === selectedStage;
    return matchesSearch && matchesStage;
  });

  const getStageStats = () => {
    return stages.map(stage => ({
      ...stage,
      count: contacts.filter(c => c.stage === stage.id).length,
      value: contacts.filter(c => c.stage === stage.id).reduce((sum, c) => sum + (c.value || 0), 0),
    }));
  };

  return (
    <DashboardLayout type="dealer">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-serif text-foreground">CRM Pipeline</h1>
            <p className="text-muted-foreground">Manage your leads and close more deals</p>
          </div>
        </div>

        {/* Pipeline Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {getStageStats().map((stage) => (
            <button
              key={stage.id}
              onClick={() => setSelectedStage(stage.id)}
              className={`glass-card p-4 rounded-xl text-left transition-all ${
                selectedStage === stage.id ? 'ring-2 ring-gold' : ''
              }`}
            >
              <div className={`inline-flex px-2 py-1 rounded-full text-xs font-medium border ${stage.color} mb-2`}>
                {stage.label}
              </div>
              <div className="text-2xl font-semibold text-foreground">{stage.count}</div>
              <div className="text-xs text-muted-foreground">
                ${(stage.value / 1000).toFixed(0)}K value
              </div>
            </button>
          ))}
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-background/50"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setSelectedStage('all')}
            className={selectedStage === 'all' ? 'bg-muted' : ''}
          >
            View All ({contacts.length})
          </Button>
        </div>

        {/* Contacts Grid */}
        <div className="grid gap-4">
          {filteredContacts.map((contact) => (
            <div key={contact.id} className="glass-card p-6 rounded-xl">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                {/* Contact Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                      <User className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{contact.name}</h3>
                      <p className="text-xs text-muted-foreground">{contact.email}</p>
                    </div>
                    <div className={`ml-2 px-2 py-1 rounded-full text-xs font-medium border ${
                      stages.find(s => s.id === contact.stage)?.color
                    }`}>
                      {stages.find(s => s.id === contact.stage)?.label}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-gold mb-3">
                    <Building2 className="w-4 h-4" />
                    {contact.propertyTitle}
                  </div>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      {contact.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      {contact.phone}
                    </span>
                    {contact.value && (
                      <span className="flex items-center gap-1 text-emerald-400">
                        Est. Value: ${contact.value.toLocaleString()}
                      </span>
                    )}
                  </div>
                  
                  {/* Notes */}
                  {contact.notes && contact.notes.length > 0 && (
                    <div className="bg-muted/30 rounded-lg p-3 mb-3">
                      <p className="text-xs text-muted-foreground font-medium mb-1">Latest Note:</p>
                      <p className="text-sm text-foreground">{contact.notes[contact.notes.length - 1]}</p>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    Added {contact.createdAt}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2 lg:flex-col lg:w-40">
                  {/* Stage Change Dropdown */}
                  <Select
                    value={contact.stage}
                    onValueChange={(value) => updateContactStage(contact.id, value as CRMContact['stage'])}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Move to..." />
                    </SelectTrigger>
                    <SelectContent>
                      {stages.map((stage) => (
                        <SelectItem key={stage.id} value={stage.id}>
                          {stage.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Send Email */}
                  <Dialog open={emailDialogOpen && selectedContact?.id === contact.id} onOpenChange={(open) => {
                    setEmailDialogOpen(open);
                    if (open) setSelectedContact(contact);
                  }}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="w-full gap-2">
                        <Send className="w-4 h-4" />
                        Email
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-lg">
                      <DialogHeader>
                        <DialogTitle>Send Email to {contact.name}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 mt-4">
                        <div>
                          <label className="text-sm font-medium">Template</label>
                          <Select onValueChange={applyTemplate}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a template..." />
                            </SelectTrigger>
                            <SelectContent>
                              {defaultTemplates.map((template) => (
                                <SelectItem key={template.id} value={template.id}>
                                  {template.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <label className="text-sm font-medium">Subject</label>
                          <Input
                            value={emailContent.subject}
                            onChange={(e) => setEmailContent(prev => ({ ...prev, subject: e.target.value }))}
                            placeholder="Email subject..."
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium">Body</label>
                          <Textarea
                            value={emailContent.body}
                            onChange={(e) => setEmailContent(prev => ({ ...prev, body: e.target.value }))}
                            placeholder="Email body..."
                            rows={8}
                          />
                        </div>
                        <Button onClick={sendEmail} className="w-full" variant="emerald">
                          <Send className="w-4 h-4 mr-2" />
                          Send Email
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* Add Note */}
                  <Dialog open={noteDialogOpen && selectedContact?.id === contact.id} onOpenChange={(open) => {
                    setNoteDialogOpen(open);
                    if (open) setSelectedContact(contact);
                  }}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="w-full gap-2">
                        <Plus className="w-4 h-4" />
                        Add Note
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Note for {contact.name}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 mt-4">
                        <Textarea
                          value={newNote}
                          onChange={(e) => setNewNote(e.target.value)}
                          placeholder="Enter your note..."
                          rows={4}
                        />
                        <Button onClick={() => addNote(contact.id)} className="w-full" variant="emerald">
                          Save Note
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </div>
          ))}

          {filteredContacts.length === 0 && (
            <div className="glass-card p-12 rounded-xl text-center">
              <User className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No contacts found in this stage</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
