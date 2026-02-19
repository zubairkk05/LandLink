import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  MessageSquare, 
  BarChart3, 
  CreditCard, 
  Settings, 
  LogOut,
  Menu,
  X,
  Shield,
  CheckCircle,
  Home,
  UserCheck,
  Star,
  Mail
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

interface DashboardLayoutProps {
  children: React.ReactNode;
  type: 'dealer' | 'admin';
}

const dealerNavItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dealer' },
  { icon: Building2, label: 'Properties', path: '/dealer/properties' },
  { icon: MessageSquare, label: 'Leads', path: '/dealer/leads' },
  { icon: UserCheck, label: 'CRM', path: '/dealer/crm' },
  { icon: BarChart3, label: 'Analytics', path: '/dealer/analytics' },
  { icon: CreditCard, label: 'Billing', path: '/dealer/billing' },
  { icon: Settings, label: 'Settings', path: '/dealer/settings' },
];

const adminNavItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: Building2, label: 'Listings', path: '/admin/listings' },
  { icon: Users, label: 'Dealers', path: '/admin/dealers' },
  { icon: UserCheck, label: 'CRM', path: '/admin/crm' },
  { icon: Mail, label: 'Email Templates', path: '/admin/emails' },
  { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
  { icon: CreditCard, label: 'Tier Management', path: '/admin/tiers' },
  { icon: CreditCard, label: 'Billing', path: '/admin/billing' },
  { icon: CheckCircle, label: 'Categories', path: '/admin/categories' },
  { icon: Star, label: 'Featured', path: '/admin/featured' },
  { icon: Settings, label: 'Settings', path: '/admin/settings' },
];

export default function DashboardLayout({ children, type }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = type === 'admin' ? adminNavItems : dealerNavItems;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar - Fixed position */}
      <aside
        className={cn(
          'fixed top-0 left-0 z-50 h-screen w-64 bg-card border-r border-border transition-transform duration-300 flex flex-col',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo - Fixed at top */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-border shrink-0">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-gold to-gold/60 rounded-lg flex items-center justify-center">
              <span className="text-background font-bold text-sm">LE</span>
            </div>
            <span className="font-serif text-lg text-foreground">Landlink</span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Info - Fixed below logo */}
        <div className="p-4 border-b border-border shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold/20 to-emerald/20 flex items-center justify-center">
              {type === 'admin' ? (
                <Shield className="w-5 h-5 text-gold" />
              ) : (
                <Building2 className="w-5 h-5 text-gold" />
              )}
            </div>
            <div>
              <p className="font-medium text-foreground text-sm">{user?.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{type}</p>
            </div>
          </div>
        </div>

        {/* Navigation - Scrollable */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200',
                  isActive
                    ? 'bg-gold/10 text-gold border border-gold/20'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Footer - Fixed at bottom */}
        <div className="p-4 border-t border-border space-y-2 shrink-0">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
          >
            <Home className="w-5 h-5" />
            Back to Site
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content - With left margin on desktop */}
      <div className="lg:ml-64 min-h-screen flex flex-col">
        {/* Top Bar - Sticky */}
        <header className="sticky top-0 z-30 h-16 bg-card border-b border-border flex items-center justify-between px-4 lg:px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-muted-foreground hover:text-foreground"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="hidden lg:block" />

          <div className="flex items-center gap-4 ml-auto">
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">{user?.name}</p>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold/20 to-emerald/20 flex items-center justify-center">
              <span className="text-gold font-medium">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>
        </header>

        {/* Page Content - Scrollable */}
        <main className="flex-1 p-4 lg:p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
