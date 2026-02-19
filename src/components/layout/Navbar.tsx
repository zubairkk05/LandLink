import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, User, LogOut, LayoutDashboard, Settings, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import LandlinkLogo from "@/assets/LandLink-logo.jpg";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Buy", href: "/properties?type=buy" },
    { name: "Rent", href: "/properties?type=rent" },
    { name: "Projects", href: "/properties?type=projects" },
    { name: "For Agents", href: "/pricing" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const getDashboardLink = () => {
    if (!user) return "/login";
    if (user.role === "admin") return "/admin";
    if (user.role === "dealer") return "/dealer";
    return "/profile";
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled || !isHomePage
          ? "bg-white/90 backdrop-blur-xl shadow-glass py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold via-gold-light to-gold p-1.5 shadow-lg">
              <img src={LandlinkLogo} alt="Landlink" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span
                className={cn(
                  "font-serif text-xl font-semibold tracking-tight transition-colors leading-tight",
                  isScrolled || !isHomePage ? "text-primary" : "text-white"
                )}
              >
                Landlink
              </span>
              <span
                className={cn(
                  "text-[10px] uppercase tracking-[0.2em] font-medium transition-colors",
                  isScrolled || !isHomePage ? "text-muted-foreground" : "text-white/70"
                )}
              >
                Premium Properties
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-accent",
                  isScrolled || !isHomePage
                    ? "text-foreground"
                    : "text-white/90 hover:text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTA / User Menu */}
          <div className="hidden lg:flex items-center gap-4">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant={isScrolled || !isHomePage ? "outline" : "hero"}
                    size="sm"
                    className="gap-2"
                  >
                    <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center text-gold text-xs font-semibold">
                      {user.name.charAt(0)}
                    </div>
                    {user.name.split(" ")[0]}
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-2 py-2">
                    <p className="font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 text-xs bg-gold/20 text-gold rounded-full capitalize">
                      {user.role}
                    </span>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate(getDashboardLink())}>
                    <LayoutDashboard className="w-4 h-4 mr-2" />
                    Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/profile")}>
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/profile")}>
                    <Heart className="w-4 h-4 mr-2" />
                    Favorites
                  </DropdownMenuItem>
                  {(user.role === "dealer" || user.role === "admin") && (
                    <DropdownMenuItem onClick={() => navigate("/dealer/settings")}>
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-500">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button
                  variant={isScrolled || !isHomePage ? "ghost" : "hero"}
                  size="sm"
                  onClick={() => navigate("/login")}
                >
                  Sign In
                </Button>
                <Button variant="emerald" size="sm" onClick={() => navigate("/signup")}>
                  Become a Dealer
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X
                className={cn(
                  "w-6 h-6",
                  isScrolled || !isHomePage ? "text-foreground" : "text-white"
                )}
              />
            ) : (
              <Menu
                className={cn(
                  "w-6 h-6",
                  isScrolled || !isHomePage ? "text-foreground" : "text-white"
                )}
              />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 animate-slide-down">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    "text-base font-medium py-2 transition-colors",
                    isScrolled || !isHomePage
                      ? "text-foreground"
                      : "text-white"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              {user ? (
                <>
                  <div className="pt-4 border-t border-white/20 space-y-3">
                    <div className="flex items-center gap-3 p-2 bg-muted/20 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-semibold">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className={cn("font-medium", isScrolled || !isHomePage ? "text-foreground" : "text-white")}>{user.name}</p>
                        <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => { navigate(getDashboardLink()); setIsMobileMenuOpen(false); }}
                    >
                      <LayoutDashboard className="w-4 h-4 mr-2" /> Dashboard
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full text-red-500"
                      onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}
                    >
                      <LogOut className="w-4 h-4 mr-2" /> Sign Out
                    </Button>
                  </div>
                </>
              ) : (
                <div className="flex flex-col gap-3 pt-4 border-t border-white/20">
                  <Button
                    variant={isScrolled || !isHomePage ? "outline" : "hero"}
                    onClick={() => { navigate("/login"); setIsMobileMenuOpen(false); }}
                  >
                    Sign In
                  </Button>
                  <Button
                    variant="emerald"
                    onClick={() => { navigate("/signup"); setIsMobileMenuOpen(false); }}
                  >
                    Become a Dealer
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
