import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import type { Favorite } from "@shared/schema";
import { User, Mail, Calendar, Star, LogOut, ExternalLink } from "lucide-react";
import { format } from "date-fns";
import { Link } from "wouter";

export default function Profile() {
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const hasRedirected = useRef(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated && !hasRedirected.current) {
      hasRedirected.current = true;
      toast({
        title: "Please log in",
        description: "You need to be logged in to view your profile.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, authLoading, toast]);

  // Fetch user favorites for stats
  const { data: favorites = [], isLoading: favoritesLoading } = useQuery<Favorite[]>({
    queryKey: ["/api/favorites"],
    enabled: isAuthenticated,
    retry: false,
  });

  const getInitials = (firstName?: string | null, lastName?: string | null) => {
    const first = firstName?.charAt(0) || "";
    const last = lastName?.charAt(0) || "";
    return (first + last).toUpperCase() || "U";
  };

  if (authLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 glass">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Skeleton className="w-24 h-24 rounded-full" />
              <div className="space-y-2 flex-1 text-center sm:text-left">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-64" />
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 relative z-10">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* User Info Card */}
        <Card className="p-8 glass" data-testid="card-user-info">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Avatar className="w-24 h-24 border-4 border-primary/30">
              <AvatarImage src={user?.profileImageUrl || undefined} alt={user?.firstName || "User"} className="object-cover" />
              <AvatarFallback className="bg-primary/20 text-primary text-2xl font-semibold">
                {getInitials(user?.firstName, user?.lastName)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 text-center sm:text-left">
              <h1 className="font-display text-3xl font-bold mb-2" data-testid="text-user-name">
                {user?.firstName} {user?.lastName}
              </h1>
              <div className="flex flex-col sm:flex-row items-center gap-4 text-muted-foreground">
                <span className="flex items-center gap-2" data-testid="text-user-email">
                  <Mail className="w-4 h-4" />
                  {user?.email}
                </span>
                {user?.createdAt && (
                  <span className="flex items-center gap-2" data-testid="text-member-since">
                    <Calendar className="w-4 h-4" />
                    Member since {format(new Date(user.createdAt), "MMMM yyyy")}
                  </span>
                )}
              </div>
            </div>

            <Button
              variant="outline"
              onClick={() => window.location.href = "/api/logout"}
              className="gap-2"
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4" />
              Log out
            </Button>
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Card className="p-6 glass" data-testid="card-favorites-stat">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                <Star className="w-6 h-6 text-yellow-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Favorites</p>
                <p className="text-3xl font-bold font-display" data-testid="text-favorites-count">
                  {favoritesLoading ? <Skeleton className="h-8 w-12" /> : favorites?.length || 0}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 glass" data-testid="card-member-stat">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <User className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Account Status</p>
                <p className="text-lg font-semibold text-green-400">Active</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Favorites */}
        <Card className="p-6 glass" data-testid="card-recent-favorites">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-xl font-semibold">Recent Favorites</h2>
            {favorites && favorites.length > 0 && (
              <Link href="/favorites">
                <Button variant="ghost" size="sm" className="gap-2" data-testid="link-view-all-favorites">
                  View All
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </Link>
            )}
          </div>

          {favoritesLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="aspect-square rounded-lg" />
              ))}
            </div>
          ) : favorites && favorites.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {favorites.slice(0, 4).map((favorite) => (
                <div
                  key={favorite.id}
                  className="aspect-square rounded-lg overflow-hidden relative group"
                  data-testid={`img-favorite-${favorite.id}`}
                >
                  {favorite.mediaType === "image" ? (
                    <img
                      src={favorite.url}
                      alt={favorite.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full bg-muted flex items-center justify-center">
                      <span className="text-muted-foreground text-sm">Video</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-2 left-2 right-2">
                      <p className="text-white text-xs font-medium line-clamp-2">{favorite.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-primary" />
              </div>
              <p className="text-muted-foreground mb-4">No favorites yet. Start exploring!</p>
              <Link href="/">
                <Button data-testid="button-explore">Explore NASA APOD</Button>
              </Link>
            </div>
          )}
        </Card>

        {/* Account Actions */}
        <Card className="p-6 glass" data-testid="card-account-actions">
          <h2 className="font-display text-xl font-semibold mb-4">Account</h2>
          <p className="text-muted-foreground mb-6">
            Your account is managed securely. Sign out to switch accounts or protect your session.
          </p>
          <Button
            variant="destructive"
            onClick={() => window.location.href = "/api/logout"}
            className="gap-2"
            data-testid="button-signout"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </Card>
      </div>
    </div>
  );
}
