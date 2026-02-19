import { Link } from "react-router-dom";

const plotCategories = [
  {
    title: "Under 120 Sq Yd",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&auto=format&fit=crop",
    count: 245,
    link: "/properties?category=plot&size=under-120"
  },
  {
    title: "120-200 Sq Yd",
    image: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=600&auto=format&fit=crop",
    count: 189,
    link: "/properties?category=plot&size=120-200"
  },
  {
    title: "200-500 Sq Yd",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop",
    count: 156,
    link: "/properties?category=plot&size=200-500"
  },
  {
    title: "500+ Sq Yd",
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=600&auto=format&fit=crop",
    count: 98,
    link: "/properties?category=plot&size=500-plus"
  },
];

const projectCategories = [
  {
    title: "Under Construction",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&auto=format&fit=crop",
    count: 67,
    link: "/properties?type=projects&status=under-construction"
  },
  {
    title: "Ready to Move",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&auto=format&fit=crop",
    count: 124,
    link: "/properties?type=projects&status=ready"
  },
  {
    title: "Pre-Launch",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&auto=format&fit=crop",
    count: 45,
    link: "/properties?type=projects&status=pre-launch"
  },
  {
    title: "Luxury Projects",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&auto=format&fit=crop",
    count: 32,
    link: "/properties?type=projects&tier=luxury"
  },
];

const houseCategories = [
  {
    title: "Independent Houses",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&fit=crop",
    count: 312,
    link: "/properties?category=house&type=independent"
  },
  {
    title: "Villas",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&auto=format&fit=crop",
    count: 178,
    link: "/properties?category=house&type=villa"
  },
  {
    title: "Farm Houses",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&auto=format&fit=crop",
    count: 89,
    link: "/properties?category=farmhouse"
  },
  {
    title: "Bungalows",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&auto=format&fit=crop",
    count: 145,
    link: "/properties?category=house&type=bungalow"
  },
];

const CategoryCard = ({ title, image, count, link }: { title: string; image: string; count: number; link: string }) => (
  <Link to={link} className="group block">
    <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="text-white font-medium text-lg mb-1">{title}</h3>
        <p className="text-white/70 text-sm">{count} Properties</p>
      </div>
    </div>
  </Link>
);

const PropertyCategories = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Explore Property Categories
          </h2>
          <p className="text-muted-foreground text-lg">
            Find your ideal property from our curated collection across different categories
          </p>
        </div>

        {/* Plots Section */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-2xl font-semibold text-foreground">Plots by Size</h3>
            <Link to="/properties?category=plot" className="text-primary hover:text-primary/80 text-sm font-medium">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {plotCategories.map((category) => (
              <CategoryCard key={category.title} {...category} />
            ))}
          </div>
        </div>

        {/* Projects Section */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-2xl font-semibold text-foreground">Builder Projects</h3>
            <Link to="/properties?type=projects" className="text-primary hover:text-primary/80 text-sm font-medium">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {projectCategories.map((category) => (
              <CategoryCard key={category.title} {...category} />
            ))}
          </div>
        </div>

        {/* Houses Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-2xl font-semibold text-foreground">Houses & Villas</h3>
            <Link to="/properties?category=house" className="text-primary hover:text-primary/80 text-sm font-medium">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {houseCategories.map((category) => (
              <CategoryCard key={category.title} {...category} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PropertyCategories;
