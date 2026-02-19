import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="relative overflow-hidden rounded-3xl bg-primary p-12 md:p-20">
          {/* Background Elements */}
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-emerald/15 blur-3xl" />
          
          {/* Content */}
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-6">
              Ready to Find Your{" "}
              <span className="text-gradient-gold">Dream Property?</span>
            </h2>
            <p className="text-white/70 text-lg md:text-xl mb-10 max-w-xl mx-auto">
              Join thousands of satisfied clients who found their perfect home through Landlink. 
              Start your journey today.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/properties">
                <Button variant="gold" size="xl">
                  Browse Properties
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/pricing">
                <Button variant="hero" size="xl">
                  Become a Dealer
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
