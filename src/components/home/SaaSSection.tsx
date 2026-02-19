import { ArrowRight, BarChart3, Users, Zap, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const benefits = [
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Track views, leads, and performance metrics in real-time",
  },
  {
    icon: Users,
    title: "Lead Management",
    description: "CRM tools to manage and nurture your property inquiries",
  },
  {
    icon: Zap,
    title: "Featured Listings",
    description: "Boost visibility with premium placement and badges",
  },
  {
    icon: Globe,
    title: "Global Exposure",
    description: "Reach international buyers and investors worldwide",
  },
];

const SaaSSection = () => {
  return (
    <section className="py-24 bg-primary text-primary-foreground overflow-hidden relative">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-emerald/10 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent text-sm font-medium mb-6">
              For Agents & Agencies
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-6">
              Grow Your Real Estate Business with{" "}
              <span className="text-gradient-gold">Landlink Pro</span>
            </h2>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              Join thousands of successful dealers using our platform to reach premium buyers, 
              manage listings effortlessly, and close deals faster than ever before.
            </p>

            {/* Benefits List */}
            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center shrink-0">
                    <benefit.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white mb-1">{benefit.title}</h4>
                    <p className="text-white/60 text-sm">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link to="/pricing">
                <Button variant="gold" size="lg">
                  View Pricing Plans
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Button variant="hero" size="lg">
                Book a Demo
              </Button>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative">
            <div className="glass-card-dark p-6 rounded-3xl">
              {/* Mock Dashboard Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-gold flex items-center justify-center">
                    <span className="text-primary font-serif font-bold">L</span>
                  </div>
                  <div>
                    <p className="text-white font-medium">Dashboard</p>
                    <p className="text-white/50 text-sm">Elite Properties NYC</p>
                  </div>
                </div>
                <div className="verified-badge">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Verified
                </div>
              </div>

              {/* Mock Stats */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: "Active Listings", value: "24" },
                  { label: "Total Views", value: "12.4K" },
                  { label: "Leads This Month", value: "89" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-4 rounded-xl bg-white/5 border border-white/10"
                  >
                    <p className="text-2xl font-serif font-semibold text-white mb-1">
                      {stat.value}
                    </p>
                    <p className="text-xs text-white/50">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Mock Chart */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-white/70">Performance Overview</p>
                  <p className="text-xs text-emerald">+23% this month</p>
                </div>
                <div className="flex items-end gap-2 h-24">
                  {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((height, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-gradient-to-t from-accent/50 to-accent"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 glass-card p-4 animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-emerald" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">New Lead</p>
                  <p className="text-xs text-muted-foreground">Manhattan Penthouse</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TrendingUp = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

export default SaaSSection;
