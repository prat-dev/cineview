import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Star } from "lucide-react";
import type { Movie } from "@/types";
import { Badge } from "@/components/ui/badge";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link href={`/movies/${movie.id}`} className="group block h-full">
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-primary/50 transform hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative aspect-[2/3] w-full">
            <Image
              src={movie.posterUrl}
              alt={movie.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
              data-ai-hint="movie poster"
            />
          </div>
        </CardHeader>
        <CardContent className="flex-1 p-3">
          <CardTitle className="font-headline text-lg leading-tight mb-1 truncate group-hover:text-primary transition-colors">
            {movie.title}
          </CardTitle>
          <p className="text-sm text-muted-foreground">{movie.releaseYear}</p>
        </CardContent>
        <CardFooter className="p-3 pt-0">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="font-bold text-sm text-foreground">
              {movie.averageRating.toFixed(1)}
            </span>
            {movie.reviews.length > 0 && (
              <span className="text-xs">({movie.reviews.length})</span>
            )}
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
