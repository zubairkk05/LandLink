import { useState, useEffect, useRef } from "react";
import { Search, MapPin } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import heroVideo1 from "@/assets/videos/LandLink-hero-1.mp4";
import heroVideo2 from "@/assets/videos/LandLink-hero-2.mp4";

const HeroSection = () => {
  const [activeTab, setActiveTab] = useState<"buy" | "rent" | "projects">("buy");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const videos = [heroVideo1, heroVideo2];

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setCurrentVideoIndex((idx) => (idx + 1) % videos.length);
            return 0;
          }
          return prev + 1;
        });
      }, 100); // 10 seconds total (100 * 100ms)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, videos.length]);

  useEffect(() => {
    setProgress(0);
    videoRefs.current.forEach((video, index) => {
      if (video) {
        if (index === currentVideoIndex) {
          video.currentTime = 0;
          if (isPlaying) video.play();
        } else {
          video.pause();
        }
      }
    });
  }, [currentVideoIndex, isPlaying]);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
    const currentVideo = videoRefs.current[currentVideoIndex];
    if (currentVideo) {
      if (isPlaying) {
        currentVideo.pause();
      } else {
        currentVideo.play();
      }
    }
  };

  const goToVideo = (index: number) => {
    setCurrentVideoIndex(index);
    setProgress(0);
  };

  const tabs = [
    { id: "buy", label: "Buy" },
    { id: "rent", label: "Rent" },
    { id: "projects", label: "Projects" },
  ] as const;

  const handleSearch = () => {
    navigate(`/properties?type=${activeTab}&q=${searchQuery}`);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background Carousel */}
      {videos.map((video, index) => (
        <video
          key={index}
          ref={(el) => (videoRefs.current[index] = el)}
          autoPlay={index === 0}
          muted
          loop
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            index === currentVideoIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={video} type="video/mp4" />
        </video>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/50 to-primary/80" />

      {/* Video Controls */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {/* Progress Indicators */}
        <div className="flex gap-2">
          {videos.map((_, index) => (
            <button
              key={index}
              onClick={() => goToVideo(index)}
              className="relative h-1 rounded-full overflow-hidden transition-all duration-300"
              style={{ width: index === currentVideoIndex ? "48px" : "8px" }}
            >
              <div className="absolute inset-0 bg-white/40" />
              {index === currentVideoIndex && (
                <div
                  className="absolute inset-y-0 left-0 bg-white transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              )}
              {index !== currentVideoIndex && (
                <div
                  className={`absolute inset-0 ${
                    index < currentVideoIndex ? "bg-white" : "bg-white/40"
                  }`}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 w-32 h-32 rounded-full bg-accent/20 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-20 w-48 h-48 rounded-full bg-emerald/20 blur-3xl animate-float delay-500" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
          <span className="text-sm text-white/90">
            Find Your Perfect Property
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-semibold text-white mb-6 animate-slide-up">
          Own Better.{" "}
          <span className="text-gradient-gold">Invest Smarter.</span>
          <br />
          Live Premium.
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-12 animate-slide-up delay-100">
          Discover luxury properties across the globe. Verified dealers, premium
          listings, and a seamless buying experience.
        </p>

        {/* Search Box */}
        <div className="max-w-4xl mx-auto animate-scale-in delay-200">
          <div className="glass-card p-3">
            {/* Tabs */}
            <div className="flex gap-1 mb-4 p-1 bg-secondary rounded-xl">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-2.5 px-6 rounded-lg text-sm font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Fields */}
            <div className="flex flex-col md:flex-row gap-3">
              {/* Location Input */}
              <div className="flex-1 relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Enter city, neighborhood, or address..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-14 pl-12 pr-4 rounded-xl bg-secondary/50 border border-border/50 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-foreground placeholder:text-muted-foreground"
                />
              </div>

              {/* Property Type Dropdown */}
              <div className="md:w-48">
                <Select defaultValue="all">
                  <SelectTrigger className="h-14 rounded-xl bg-secondary/50 border-border/50 focus:border-accent focus:ring-2 focus:ring-accent/20">
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                    <SelectItem value="villa">Villa</SelectItem>
                    <SelectItem value="penthouse">Penthouse</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Search Button */}
              <Button variant="emerald" size="xl" onClick={handleSearch} className="md:w-auto">
                <Search className="w-5 h-5" />
                <span>Search</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mt-16 animate-fade-in delay-300">
          {[
            { value: "50K+", label: "Properties" },
            { value: "120+", label: "Countries" },
            { value: "10K+", label: "Verified Dealers" },
            { value: "$2B+", label: "Transactions" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-3xl md:text-4xl font-semibold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-white/60">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
