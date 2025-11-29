import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { NasaApod, Favorite } from "@shared/schema";
import { Star, Calendar, ChevronLeft, ChevronRight, ExternalLink, Info } from "lucide-react";
import { format, subDays, addDays, isAfter, parseISO } from "date-fns";

export default function Home() {
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(format(today, "yyyy-MM-dd"));

  // Fetch today's APOD
  const { data: todayApod, isLoading: todayLoading } = useQuery<NasaApod>({
    queryKey: ["/api/nasa/apod"],
  });

  // Fetch selected date APOD if different from today
  const { data: selectedApod, isLoading: selectedLoading } = useQuery<NasaApod>({
    queryKey: [`/api/nasa/apod?date=${selectedDate}`],
    enabled: selectedDate !== format(today, "yyyy-MM-dd"),
  });

  // Fetch recent APODs for the grid
  const { data: recentApods, isLoading: recentLoading } = useQuery<NasaApod[]>({
    queryKey: ["/api/nasa/apod/recent"],
  });

  // Fetch user favorites to check if current image is favorited
  const { data: favorites = [] } = useQuery<Favorite[]>({
    queryKey: ["/api/favorites"],
    enabled: isAuthenticated,
    retry: false,
  });

  // Add to favorites mutation
  const addFavoriteMutation = useMutation({
    mutationFn: async (apod: NasaApod) => {
      await apiRequest("POST", "/api/favorites", {
        apodDate: apod.date,
        title: apod.title,
        explanation: apod.explanation,
        url: apod.url,
        hdurl: apod.hdurl,
        mediaType: apod.media_type,
        copyright: apod.copyright,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/favorites"] });
      toast({
        title: "Added to favorites",
        description: "Image has been saved to your favorites.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Please log in",
          description: "You need to be logged in to save favorites.",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to add to favorites. It might already be saved.",
        variant: "destructive",
      });
    },
  });

  const currentApod = selectedDate === format(today, "yyyy-MM-dd") ? todayApod : selectedApod;
  const isLoading = selectedDate === format(today, "yyyy-MM-dd") ? todayLoading : selectedLoading;

  const isFavorited = (date: string) => {
    return favorites?.some((fav) => fav.apodDate === date);
  };

  const handlePreviousDay = () => {
    const newDate = subDays(parseISO(selectedDate), 1);
    setSelectedDate(format(newDate, "yyyy-MM-dd"));
  };

  const handleNextDay = () => {
    const newDate = addDays(parseISO(selectedDate), 1);
    if (!isAfter(newDate, today)) {
      setSelectedDate(format(newDate, "yyyy-MM-dd"));
    }
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    if (newDate && !isAfter(parseISO(newDate), today)) {
      setSelectedDate(newDate);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 relative z-10">
      {/* Hero Section - Today's APOD */}
      <section className="relative" data-testid="section-hero">
        {isLoading ? (
          <div className="h-[70vh] flex items-center justify-center">
            <div className="text-center space-y-4">
              <Skeleton className="w-64 h-8 mx-auto" />
              <Skeleton className="w-96 h-4 mx-auto" />
              <Skeleton className="w-80 h-4 mx-auto" />
            </div>
          </div>
        ) : currentApod ? (
          <div className="relative h-[70vh] overflow-hidden">
            {/* Background Image */}
            {currentApod.media_type === "image" ? (
              <img
                src={currentApod.url}
                alt={currentApod.title}
                className="absolute inset-0 w-full h-full object-cover"
                data-testid="img-hero-apod"
              />
            ) : (
              <iframe
                src={currentApod.url}
                title={currentApod.title}
                className="absolute inset-0 w-full h-full"
                allowFullScreen
                data-testid="video-hero-apod"
              />
            )}

            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

            {/* Favorite Button */}
            {isAuthenticated && (
              <div className="absolute top-4 right-4">
                <Button
                  variant={isFavorited(currentApod.date) ? "default" : "outline"}
                  size="icon"
                  className="backdrop-blur-sm bg-background/30 border-white/20 hover:bg-background/50"
                  onClick={() => !isFavorited(currentApod.date) && addFavoriteMutation.mutate(currentApod)}
                  disabled={addFavoriteMutation.isPending || isFavorited(currentApod.date)}
                  data-testid="button-favorite-hero"
                >
                  <Star className={`w-5 h-5 ${isFavorited(currentApod.date) ? "fill-current text-yellow-400" : "text-white"}`} />
                </Button>
              </div>
            )}

            {/* Content Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-12">
              <div className="max-w-4xl">
                <div className="flex items-center gap-2 text-sm text-white/80 mb-3 font-mono">
                  <Calendar className="w-4 h-4" />
                  <span data-testid="text-apod-date">{currentApod.date}</span>
                  {currentApod.copyright && (
                    <span className="ml-4">© {currentApod.copyright}</span>
                  )}
                </div>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4" data-testid="text-apod-title">
                  {currentApod.title}
                </h1>
                <p className="text-white/90 text-base sm:text-lg leading-relaxed line-clamp-3 max-w-3xl" data-testid="text-apod-explanation">
                  {currentApod.explanation}
                </p>
                {currentApod.hdurl && currentApod.media_type === "image" && (
                  <a
                    href={currentApod.hdurl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 text-primary hover:text-primary/80 transition-colors"
                    data-testid="link-hd-image"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View HD Image
                  </a>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="h-[70vh] flex items-center justify-center">
            <Card className="p-8 glass text-center">
              <Info className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Unable to load today's astronomy picture.</p>
            </Card>
          </div>
        )}
      </section>

      {/* Date Navigation */}
      <section className="px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <Card className="p-4 glass">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={handlePreviousDay}
                data-testid="button-previous-day"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>

              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={handleDateChange}
                  max={format(today, "yyyy-MM-dd")}
                  className="w-44 font-mono"
                  data-testid="input-date-picker"
                />
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={handleNextDay}
                disabled={isAfter(addDays(parseISO(selectedDate), 1), today)}
                data-testid="button-next-day"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>

              {selectedDate !== format(today, "yyyy-MM-dd") && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setSelectedDate(format(today, "yyyy-MM-dd"))}
                  data-testid="button-go-to-today"
                >
                  Today
                </Button>
              )}
            </div>
          </Card>
        </div>
      </section>

      {/* Recent APODs Grid */}
      <section className="px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6" data-testid="text-recent-title">
            Recent Discoveries
          </h2>

          {recentLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="overflow-hidden glass">
                  <Skeleton className="aspect-video w-full" />
                  <div className="p-4 space-y-2">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                </Card>
              ))}
            </div>
          ) : recentApods && recentApods.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentApods.map((apod) => (
                <Card
                  key={apod.date}
                  className="overflow-hidden glass hover-elevate cursor-pointer group"
                  onClick={() => setSelectedDate(apod.date)}
                  data-testid={`card-apod-${apod.date}`}
                >
                  <div className="aspect-video relative overflow-hidden">
                    {apod.media_type === "image" ? (
                      <img
                        src={apod.url}
                        alt={apod.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-muted flex items-center justify-center">
                        <span className="text-muted-foreground">Video</span>
                      </div>
                    )}
                    {isAuthenticated && (
                      <Button
                        variant={isFavorited(apod.date) ? "default" : "outline"}
                        size="icon"
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm bg-background/30 border-white/20"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!isFavorited(apod.date)) {
                            addFavoriteMutation.mutate(apod);
                          }
                        }}
                        disabled={addFavoriteMutation.isPending || isFavorited(apod.date)}
                        data-testid={`button-favorite-${apod.date}`}
                      >
                        <Star className={`w-4 h-4 ${isFavorited(apod.date) ? "fill-current text-yellow-400" : "text-white"}`} />
                      </Button>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-semibold text-lg mb-1 line-clamp-1" data-testid={`text-title-${apod.date}`}>
                      {apod.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-mono" data-testid={`text-date-${apod.date}`}>
                      {apod.date}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-8 glass text-center">
              <Info className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No recent images available.</p>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}
