import { getMovieById } from "@/lib/data";
import Header from "@/components/layout/Header";
import { MovieDetailClient } from "@/components/movies/MovieDetailClient";
import { notFound } from "next/navigation";

export default async function MovieDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const movie = await getMovieById(params.id);

  if (!movie) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <MovieDetailClient movie={movie} />
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground border-t">
        <p>&copy; {new Date().getFullYear()} CineView. All rights reserved.</p>
      </footer>
    </div>
  );
}
