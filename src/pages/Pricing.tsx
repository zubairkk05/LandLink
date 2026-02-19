import { useState } from "react";
import { Check, X, ArrowRight, Zap, Star, Building2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const plans = [
  {
    id: "free",
    name: "Free",
    description: "For property owners looking to sell or rent",
    price: "$0",
    period: "forever",
    icon: Star,
    features: [
      { name: "Up to 3 listings", included: true },
      { name: "Basic analytics", included: true },
      { name: "Email support", included: true },
      { name: "Standard visibility", included: true },
      { name: "Featured listings", included: false },
      { name: "Lead management CRM", included: false },
      { name: "Priority support", included: false },
      { name: "API access", included: false },
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    id: "starter",
    name: "Starter Dealer",
    description: "For independent agents starting out",
    price: "$49",
    period: "/month",
    icon: Zap,
    features: [
      { name: "Up to 25 listings", included: true },
      { name: "Advanced analytics", included: true },
      { name: "Priority email support", included: true },
      { name: "Enhanced visibility", included: true },
      { name: "5 featured listings/month", included: true },
      { name: "Basic lead CRM", included: true },
      { name: "Priority support", included: false },
      { name: "API access", included: false },
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    id: "professional",
    name: "Professional",
    description: "For growing real estate businesses",
    price: "$149",
    period: "/month",
    icon: Building2,
    features: [
      { name: "Up to 100 listings", included: true },
      { name: "Full analytics suite", included: true },
      { name: "24/7 priority support", included: true },
      { name: "Premium visibility", included: true },
      { name: "20 featured listings/month", included: true },
      { name: "Advanced lead CRM", included: true },
      { name: "Dedicated account manager", included: true },
      { name: "API access", included: false },
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For large agencies and franchises",
    price: "Custom",
    period: "",
    icon: Building2,
    features: [
      { name: "Unlimited listings", included: true },
      { name: "Custom analytics & reports", included: true },
      { name: "Dedicated support team", included: true },
      { name: "Maximum visibility", included: true },
      { name: "Unlimited featured listings", included: true },
      { name: "White-label CRM", included: true },
      { name: "Multi-agent management", included: true },
      { name: "Full API access", included: true },
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

const faqs = [
  {
    question: "Can I switch plans at any time?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate your billing accordingly.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for enterprise clients.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes! Starter and Professional plans come with a 14-day free trial. No credit card required to start.",
  },
  {
    question: "What happens to my listings if I downgrade?",
    answer:
      "Your existing listings remain active. However, if you exceed the new plan's limit, you won't be able to add new listings until you're within the limit.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "We offer a 30-day money-back guarantee for annual plans. Monthly plans can be cancelled anytime with no refund for the current period.",
  },
  {
    question: "How does the verification process work?",
    answer:
      "All dealers undergo our verification process which includes identity verification, business license check, and background screening. This typically takes 2-3 business days.",
  },
];

const Pricing = () => {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annual">(
    "monthly"
  );
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-pearl">
        <div className="container mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent text-sm font-medium mb-6">
            For Agents & Agencies
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Choose the plan that fits your business. Scale as you grow with no hidden fees.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 p-1.5 rounded-full bg-secondary">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={cn(
                "px-6 py-2.5 rounded-full text-sm font-medium transition-all",
                billingPeriod === "monthly"
                  ? "bg-white shadow-md text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod("annual")}
              className={cn(
                "px-6 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2",
                billingPeriod === "annual"
                  ? "bg-white shadow-md text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Annual
              <span className="px-2 py-0.5 rounded-full bg-emerald/20 text-emerald text-xs">
                Save 20%
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 -mt-8">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan, index) => (
              <div
                key={plan.id}
                className={cn(
                  "relative p-6 rounded-2xl transition-all duration-500 animate-slide-up",
                  plan.popular
                    ? "bg-primary text-primary-foreground ring-2 ring-accent shadow-luxury scale-105 lg:-mt-4 lg:mb-4"
                    : "bg-card border border-border/50 hover:border-accent/30 hover:shadow-luxury"
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 rounded-full bg-gradient-gold text-primary text-xs font-semibold uppercase tracking-wider">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Plan Header */}
                <div className="mb-6">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
                      plan.popular ? "bg-white/20" : "bg-accent/20"
                    )}
                  >
                    <plan.icon
                      className={cn(
                        "w-6 h-6",
                        plan.popular ? "text-white" : "text-accent"
                      )}
                    />
                  </div>
                  <h3
                    className={cn(
                      "font-serif text-xl font-semibold mb-2",
                      plan.popular ? "text-white" : "text-foreground"
                    )}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={cn(
                      "text-sm",
                      plan.popular ? "text-white/70" : "text-muted-foreground"
                    )}
                  >
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <span
                    className={cn(
                      "font-serif text-4xl font-semibold",
                      plan.popular ? "text-white" : "text-foreground"
                    )}
                  >
                    {plan.price === "Custom"
                      ? "Custom"
                      : billingPeriod === "annual" && plan.price !== "$0"
                      ? `$${Math.round(parseInt(plan.price.replace("$", "")) * 0.8)}`
                      : plan.price}
                  </span>
                  {plan.period && (
                    <span
                      className={cn(
                        "text-sm",
                        plan.popular ? "text-white/70" : "text-muted-foreground"
                      )}
                    >
                      {billingPeriod === "annual" && plan.price !== "$0"
                        ? "/month billed annually"
                        : plan.period}
                    </span>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature.name} className="flex items-center gap-3">
                      {feature.included ? (
                        <div
                          className={cn(
                            "w-5 h-5 rounded-full flex items-center justify-center",
                            plan.popular ? "bg-emerald" : "bg-emerald/20"
                          )}
                        >
                          <Check
                            className={cn(
                              "w-3 h-3",
                              plan.popular ? "text-white" : "text-emerald"
                            )}
                          />
                        </div>
                      ) : (
                        <div
                          className={cn(
                            "w-5 h-5 rounded-full flex items-center justify-center",
                            plan.popular ? "bg-white/10" : "bg-muted"
                          )}
                        >
                          <X
                            className={cn(
                              "w-3 h-3",
                              plan.popular
                                ? "text-white/40"
                                : "text-muted-foreground"
                            )}
                          />
                        </div>
                      )}
                      <span
                        className={cn(
                          "text-sm",
                          !feature.included &&
                            (plan.popular
                              ? "text-white/40"
                              : "text-muted-foreground")
                        )}
                      >
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  variant={plan.popular ? "gold" : plan.id === "free" ? "outline" : "emerald"}
                  className="w-full"
                  size="lg"
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-semibold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-lg">
              Everything you need to know about our pricing and plans.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-2xl bg-card border border-border/50 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-secondary/30 transition-colors"
                >
                  <span className="font-medium text-foreground">
                    {faq.question}
                  </span>
                  <span
                    className={cn(
                      "w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center transition-transform",
                      openFaq === index && "rotate-45"
                    )}
                  >
                    <span className="text-accent font-medium">+</span>
                  </span>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-5 text-muted-foreground animate-slide-down">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="relative overflow-hidden rounded-3xl bg-primary p-12 md:p-16 text-center">
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-accent/20 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-emerald/15 blur-3xl" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-white mb-4">
                Ready to Grow Your Real Estate Business?
              </h2>
              <p className="text-white/70 text-lg mb-8">
                Join thousands of successful dealers on Landlink. Start your free trial today.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button variant="gold" size="xl">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button variant="hero" size="xl">
                  Talk to Sales
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
