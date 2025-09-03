import Header from "@/components/layout/Header";
import { HomePageClient } from "@/components/home/HomePageClient";
import { getMovies, getGenres } from "@/lib/data";

export default async function Home() {
  const movies = await getMovies();
  const genres = await getGenres();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary tracking-tight">
            CineView
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover, rate, and discuss your favorite films. Your next cinematic
            adventure starts here.
          </p>
        </div>
        <HomePageClient initialMovies={movies} allGenres={genres} />
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground border-t">
        <p>&copy; {new Date().getFullYear()} CineView. All rights reserved.</p>
      </footer>
    </div>
  );
}
