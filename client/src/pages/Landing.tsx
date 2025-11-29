import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Rocket, Star, Globe, Database, ArrowRight } from "lucide-react";

export default function Landing() {
  const features = [
    {
      icon: Rocket,
      title: "NASA APOD",
      description: "Discover breathtaking astronomy pictures from NASA's archives. Explore the cosmos one day at a time.",
    },
    {
      icon: Star,
      title: "Save Favorites",
      description: "Build your personal collection of the most stunning space images. Never lose a cosmic moment.",
    },
    {
      icon: Globe,
      title: "3D Solar System",
      description: "Explore an interactive 3D model of our solar system. Click on planets to learn fascinating facts.",
    },
    {
      icon: Database,
      title: "Space Datasets",
      description: "Discover and contribute to our collection of space objects, missions, and celestial bodies.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col relative z-10">
      {/* Hero Section */}
      <div className="flex-1 flex items-center justify-center px-4 pt-20 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* Animated planet icon */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary via-purple-500 to-blue-600 animate-pulse-glow flex items-center justify-center">
                <Globe className="w-12 h-12 text-white" />
              </div>
              {/* Orbiting ring */}
              <div className="absolute inset-0 border-2 border-primary/30 rounded-full animate-orbit" style={{ transform: 'rotateX(70deg)' }} />
            </div>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
            <span className="text-gradient">Explore the</span>
            <br />
            <span className="text-foreground">Cosmos</span>
          </h1>

          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Your gateway to the universe. Discover NASA's breathtaking astronomy pictures,
            explore our solar system in 3D, and save your favorite cosmic moments.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <Button
              size="lg"
              onClick={() => window.location.href = "/api/login"}
              className="gap-2 text-lg px-8 py-6 glow-primary"
              data-testid="button-get-started"
            >
              Get Started
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                const featuresSection = document.getElementById('features');
                featuresSection?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-lg px-8 py-6"
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-center mb-4">
            Everything you need to explore space
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            From daily NASA images to interactive 3D experiences, we've got you covered.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.title}
                  className="p-6 glass hover-elevate cursor-default animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  data-testid={`card-feature-${feature.title.toLowerCase().replace(" ", "-")}`}
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 sm:p-12 glass text-center">
            <h2 className="font-display text-3xl font-bold mb-4">
              Ready to begin your journey?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Join thousands of space enthusiasts exploring the cosmos. Create your account and start saving your favorite astronomical discoveries.
            </p>
            <Button
              size="lg"
              onClick={() => window.location.href = "/api/login"}
              className="gap-2 glow-primary"
              data-testid="button-start-exploring"
            >
              <Rocket className="w-5 h-5" />
              Start Exploring
            </Button>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border/30">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-primary" />
            <span className="font-display font-semibold">Space Explorer</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Powered by NASA Open APIs
          </p>
        </div>
      </footer>
    </div>
  );
}
