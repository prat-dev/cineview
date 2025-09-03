"use client";

import { useState, useMemo } from "react";
import type { Movie } from "@/types";
import SearchAndFilter from "@/components/movies/SearchAndFilter";
import MovieGrid from "@/components/movies/MovieGrid";

interface HomePageClientProps {
  initialMovies: Movie[];
  allGenres: string[];
}

export function HomePageClient({
  initialMovies,
  allGenres,
}: HomePageClientProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [releaseYear, setReleaseYear] = useState("All");

  const filteredMovies = useMemo(() => {
    return initialMovies
      .filter((movie) =>
        movie.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter(
        (movie) =>
          selectedGenre === "All" || movie.genres.includes(selectedGenre)
      )
      .filter(
        (movie) =>
          releaseYear === "All" || movie.releaseYear.toString() === releaseYear
      )
      .slice(0, 20); // Max 20 movies
  }, [initialMovies, searchTerm, selectedGenre, releaseYear]);

  const uniqueYears = useMemo(() => {
    const years = new Set(initialMovies.map((m) => m.releaseYear.toString()));
    return ["All", ...Array.from(years).sort((a, b) => Number(b) - Number(a))];
  }, [initialMovies]);

  return (
    <div>
      <SearchAndFilter
        genres={["All", ...allGenres]}
        years={uniqueYears}
        onSearchChange={setSearchTerm}
        onGenreChange={setSelectedGenre}
        onYearChange={setReleaseYear}
      />
      {filteredMovies.length > 0 ? (
        <MovieGrid movies={filteredMovies} />
      ) : (
        <div className="text-center py-16">
          <h3 className="font-headline text-2xl">No Movies Found</h3>
          <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
