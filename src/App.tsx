import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { FavoritesProvider } from "@/contexts/FavoritesContext";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import ScrollToTop from "@/components/ScrollToTop";

// Public Pages
import Index from "./pages/Index";
import Properties from "./pages/Properties";
import PropertyDetail from "./pages/PropertyDetail";
import Pricing from "./pages/Pricing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import NotFound from "./pages/NotFound";
import DealerProfile from "./pages/DealerProfile";

// User Pages
import UserProfile from "./pages/UserProfile";

// Dealer Pages
import DealerDashboard from "./pages/dealer/DealerDashboard";
import DealerProperties from "./pages/dealer/DealerProperties";
import DealerLeads from "./pages/dealer/DealerLeads";
import DealerCRM from "./pages/dealer/DealerCRM";
import DealerAnalytics from "./pages/dealer/DealerAnalytics";
import DealerBilling from "./pages/dealer/DealerBilling";
import DealerSettings from "./pages/dealer/DealerSettings";
import AddProperty from "./pages/dealer/AddProperty";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminListings from "./pages/admin/AdminListings";
import AdminDealers from "./pages/admin/AdminDealers";
import AdminCRM from "./pages/admin/AdminCRM";
import AdminEmails from "./pages/admin/AdminEmails";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminTiers from "./pages/admin/AdminTiers";
import AdminCategories from "./pages/admin/AdminCategories";
import AdminFeatured from "./pages/admin/AdminFeatured";
import AdminBilling from "./pages/admin/AdminBilling";
import AdminSettings from "./pages/admin/AdminSettings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <FavoritesProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Index />} />
              <Route path="/properties" element={<Properties />} />
              <Route path="/property/:id" element={<PropertyDetail />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/dealer/:id" element={<DealerProfile />} />

              {/* User Routes */}
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <UserProfile />
                  </ProtectedRoute>
                }
              />

              {/* Dealer Routes */}
              <Route
                path="/dealer"
                element={
                  <ProtectedRoute allowedRoles={['dealer', 'admin']}>
                    <DealerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dealer/properties"
                element={
                  <ProtectedRoute allowedRoles={['dealer', 'admin']}>
                    <DealerProperties />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dealer/properties/add"
                element={
                  <ProtectedRoute allowedRoles={['dealer', 'admin']}>
                    <AddProperty />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dealer/leads"
                element={
                  <ProtectedRoute allowedRoles={['dealer', 'admin']}>
                    <DealerLeads />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dealer/crm"
                element={
                  <ProtectedRoute allowedRoles={['dealer', 'admin']}>
                    <DealerCRM />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dealer/analytics"
                element={
                  <ProtectedRoute allowedRoles={['dealer', 'admin']}>
                    <DealerAnalytics />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dealer/billing"
                element={
                  <ProtectedRoute allowedRoles={['dealer', 'admin']}>
                    <DealerBilling />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dealer/settings"
                element={
                  <ProtectedRoute allowedRoles={['dealer', 'admin']}>
                    <DealerSettings />
                  </ProtectedRoute>
                }
              />

              {/* Admin Routes */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/listings"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminListings />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/dealers"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDealers />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/crm"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminCRM />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/emails"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminEmails />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/analytics"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminAnalytics />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/tiers"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminTiers />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/categories"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminCategories />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/featured"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminFeatured />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/billing"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminBilling />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/settings"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminSettings />
                  </ProtectedRoute>
                }
              />

              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </FavoritesProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
