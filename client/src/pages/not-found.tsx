import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Home, Rocket } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative z-10">
      <Card className="p-12 glass text-center max-w-md">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 animate-float">
          <Rocket className="w-10 h-10 text-primary" />
        </div>
        <h1 className="font-display text-4xl font-bold mb-4">404</h1>
        <h2 className="font-display text-xl font-semibold mb-4">Lost in Space</h2>
        <p className="text-muted-foreground mb-8">
          The page you're looking for has drifted into a black hole. Let's get you back on course.
        </p>
        <Link href="/">
          <Button className="gap-2" data-testid="button-go-home">
            <Home className="w-4 h-4" />
            Return Home
          </Button>
        </Link>
      </Card>
    </div>
  );
}
