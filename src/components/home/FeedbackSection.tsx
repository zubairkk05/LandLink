import { MessageSquare } from "lucide-react";
import FeedbackForm from "@/components/feedback/FeedbackForm";

const FeedbackSection = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Info */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
              <MessageSquare className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-accent">Your Voice Matters</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Share Your Experience
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Help us improve Landlink by sharing your feedback. Whether you've 
              worked with one of our dealers, viewed a property, or have suggestions 
              for our platform, we'd love to hear from you.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-4 rounded-xl bg-card border border-border/50">
                <p className="font-serif text-2xl font-semibold text-foreground">4.9</p>
                <p className="text-xs text-muted-foreground">Average Rating</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-card border border-border/50">
                <p className="font-serif text-2xl font-semibold text-foreground">12K+</p>
                <p className="text-xs text-muted-foreground">Reviews</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-card border border-border/50">
                <p className="font-serif text-2xl font-semibold text-foreground">98%</p>
                <p className="text-xs text-muted-foreground">Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div className="p-6 md:p-8 rounded-2xl bg-card border border-border/50 shadow-luxury">
            <FeedbackForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeedbackSection;