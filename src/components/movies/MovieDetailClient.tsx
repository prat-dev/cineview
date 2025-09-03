"use client";

import Image from "next/image";
import type { Movie } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Clapperboard, Users, Calendar, Plus, Check, Loader2 } from "lucide-react";
import ReviewList from "@/components/reviews/ReviewList";
import ReviewForm from "@/components/reviews/ReviewForm";
import { useAuth } from "@/hooks/use-auth";
import { useState, useTransition } from "react";
import { toggleWatchlistAction } from "@/lib/actions";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

export function MovieDetailClient({ movie }: { movie: Movie }) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  // In a real app, this would be derived from the user object
  const [isInWatchlist, setIsInWatchlist] = useState(
    user?.watchlist.includes(movie.id) ?? false
  );

  const handleToggleWatchlist = async () => {
    if (!user) {
        toast({ title: "Please log in", description: "You must be logged in to manage your watchlist." });
        return;
    }
    startTransition(async () => {
      const result = await toggleWatchlistAction(movie.id, isInWatchlist);
      if (result.success) {
        setIsInWatchlist(result.newState);
        toast({
            title: result.newState ? "Added to Watchlist" : "Removed from Watchlist",
            description: `${movie.title} has been ${result.newState ? 'added to' : 'removed from'} your watchlist.`,
        });
      } else {
        toast({ variant: "destructive", title: "Error", description: "Could not update watchlist." });
      }
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid md:grid-cols-3 gap-8 md:gap-12">
        <div className="md:col-span-1">
          <div className="relative aspect-[2/3] w-full rounded-lg overflow-hidden shadow-xl">
            <Image
              src={movie.posterUrl}
              alt={movie.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
              priority
              data-ai-hint="movie poster"
            />
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="flex flex-wrap gap-2 mb-4">
            {movie.genres.map((genre) => (
              <Badge key={genre} variant="outline" className="text-sm">
                {genre}
              </Badge>
            ))}
          </div>
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight mb-2">
            {movie.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-6 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{movie.releaseYear}</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <span className="text-xl font-bold text-foreground">
                {movie.averageRating.toFixed(1)}
              </span>
              <span className="text-sm">/ 5 ({movie.reviews.length} reviews)</span>
            </div>
          </div>

          <h2 className="font-headline text-2xl font-semibold mb-2">
            Synopsis
          </h2>
          <p className="mb-8 max-w-prose leading-relaxed">{movie.synopsis}</p>

          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-3">
              <Clapperboard className="w-5 h-5 mt-1 text-primary shrink-0" />
              <div>
                <h3 className="font-semibold">Director</h3>
                <p className="text-muted-foreground">{movie.director}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 mt-1 text-primary shrink-0" />
              <div>
                <h3 className="font-semibold">Cast</h3>
                <p className="text-muted-foreground">{movie.cast.join(", ")}</p>
              </div>
            </div>
          </div>

          {user && (
            <Button onClick={handleToggleWatchlist} variant="outline" disabled={isPending}>
              {isPending ? (
                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : isInWatchlist ? (
                <>
                  <Check className="mr-2 h-4 w-4" /> In Watchlist
                </>
              ) : (
                <>
                  <Plus className="mr-2 h-4 w-4" /> Add to Watchlist
                </>
              )}
            </Button>
          )}
        </div>
      </div>
      <div className="mt-12 md:mt-16">
        <h2 className="font-headline text-3xl font-bold mb-6 border-b pb-4">
          Reviews
        </h2>
        {user ? (
          <ReviewForm movieId={movie.id} />
        ) : (
          <div className="text-center p-6 bg-card rounded-lg border my-8">
            <p>
              <Link href="/login" className="font-semibold text-primary underline-offset-4 hover:underline">
                Log in
              </Link>{" "}
              or{" "}
              <Link href="/signup" className="font-semibold text-primary underline-offset-4 hover:underline">
                sign up
              </Link>{" "}
              to write a review.
            </p>
          </div>
        )}
        <ReviewList reviews={movie.reviews} />
      </div>
    </div>
  );
}
