import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  MessageSquare,
  Star,
  Building2,
  User,
  Home,
  Send,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

const feedbackSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email").max(255),
  feedbackType: z.enum(["property", "dealer", "website", "general"]),
  propertyId: z.string().optional(),
  dealerId: z.string().optional(),
  rating: z.number().min(1).max(5),
  message: z.string().min(10, "Please provide more details").max(1000),
});

type FeedbackFormData = z.infer<typeof feedbackSchema>;

const feedbackTypes = [
  { id: "property", label: "Property", icon: Home, description: "Rate a listing" },
  { id: "dealer", label: "Dealer", icon: User, description: "Rate an agent" },
  { id: "website", label: "Website", icon: Building2, description: "Site feedback" },
  { id: "general", label: "General", icon: MessageSquare, description: "Other feedback" },
] as const;

const FeedbackForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [hoveredRating, setHoveredRating] = useState(0);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FeedbackFormData>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      feedbackType: "general",
      rating: 0,
    },
  });

  const selectedType = watch("feedbackType");
  const rating = watch("rating");

  const onSubmit = async (data: FeedbackFormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    console.log("Feedback submitted:", data);
    setSubmitted(true);
    toast({
      title: "Feedback Received!",
      description: "Thank you for helping us improve Landlink.",
    });
  };

  if (submitted) {
    return (
      <div className="p-8 rounded-2xl bg-card border border-border/50 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald/20 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-emerald" />
        </div>
        <h3 className="font-serif text-2xl font-semibold mb-2">Thank You!</h3>
        <p className="text-muted-foreground mb-6">
          Your feedback helps us improve our platform and services.
        </p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>
          Submit Another Feedback
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Feedback Type Selection */}
      <div className="space-y-3">
        <Label className="text-base font-medium">What would you like to rate?</Label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {feedbackTypes.map((type) => (
            <button
              key={type.id}
              type="button"
              onClick={() => setValue("feedbackType", type.id)}
              className={cn(
                "p-4 rounded-xl border-2 transition-all text-left",
                selectedType === type.id
                  ? "border-accent bg-accent/10"
                  : "border-border/50 hover:border-accent/50 bg-card"
              )}
            >
              <type.icon
                className={cn(
                  "w-5 h-5 mb-2",
                  selectedType === type.id ? "text-accent" : "text-muted-foreground"
                )}
              />
              <p className="font-medium text-sm">{type.label}</p>
              <p className="text-xs text-muted-foreground">{type.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Property/Dealer ID (conditional) */}
      {selectedType === "property" && (
        <div className="space-y-2">
          <Label htmlFor="propertyId">Property ID (optional)</Label>
          <Input
            id="propertyId"
            placeholder="Enter property ID or leave blank"
            {...register("propertyId")}
          />
        </div>
      )}

      {selectedType === "dealer" && (
        <div className="space-y-2">
          <Label htmlFor="dealerId">Dealer/Agent Name (optional)</Label>
          <Input
            id="dealerId"
            placeholder="Enter dealer or agent name"
            {...register("dealerId")}
          />
        </div>
      )}

      {/* Rating */}
      <div className="space-y-3">
        <Label className="text-base font-medium">Your Rating</Label>
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setValue("rating", star)}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              className="p-1 transition-transform hover:scale-110"
            >
              <Star
                className={cn(
                  "w-8 h-8 transition-colors",
                  (hoveredRating || rating) >= star
                    ? "fill-accent text-accent"
                    : "text-muted-foreground/30"
                )}
              />
            </button>
          ))}
          <span className="ml-2 text-sm text-muted-foreground">
            {rating > 0 && (
              <>
                {rating === 1 && "Poor"}
                {rating === 2 && "Fair"}
                {rating === 3 && "Good"}
                {rating === 4 && "Very Good"}
                {rating === 5 && "Excellent"}
              </>
            )}
          </span>
        </div>
        {errors.rating && (
          <p className="text-sm text-destructive">Please select a rating</p>
        )}
      </div>

      {/* Contact Info */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Your Name</Label>
          <Input
            id="name"
            placeholder="John Doe"
            {...register("name")}
            className={errors.name ? "border-destructive" : ""}
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            placeholder="john@example.com"
            {...register("email")}
            className={errors.email ? "border-destructive" : ""}
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Message */}
      <div className="space-y-2">
        <Label htmlFor="message">Your Feedback</Label>
        <Textarea
          id="message"
          placeholder="Tell us about your experience..."
          rows={5}
          {...register("message")}
          className={errors.message ? "border-destructive" : ""}
        />
        {errors.message && (
          <p className="text-sm text-destructive">{errors.message.message}</p>
        )}
      </div>

      {/* Submit */}
      <Button
        type="submit"
        variant="emerald"
        size="lg"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          "Submitting..."
        ) : (
          <>
            <Send className="w-4 h-4" />
            Submit Feedback
          </>
        )}
      </Button>
    </form>
  );
};

export default FeedbackForm;