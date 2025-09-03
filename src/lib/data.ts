import type { Movie, Review, User } from "@/types";

const users: User[] = [
  {
    id: "user-1",
    name: "Alice",
    email: "alice@example.com",
    avatarUrl: "https://picsum.photos/seed/user1/100/100",
    reviews: [],
    watchlist: ["movie-1", "movie-3"],
  },
  {
    id: "user-2",
    name: "Bob",
    email: "bob@example.com",
    avatarUrl: "https://picsum.photos/seed/user2/100/100",
    reviews: [],
    watchlist: ["movie-2"],
  },
];

const reviews: Review[] = [
  {
    id: "review-1",
    movieId: "movie-1",
    userId: "user-1",
    username: "Alice",
    userAvatar: "https://picsum.photos/seed/user1/100/100",
    rating: 5,
    text: "An absolute masterpiece. The cinematography is breathtaking and the story is deeply moving. A must-watch for any sci-fi fan.",
    createdAt: "2024-05-20T14:48:00.000Z",
  },
  {
    id: "review-2",
    movieId: "movie-1",
    userId: "user-2",
    username: "Bob",
    userAvatar: "https://picsum.photos/seed/user2/100/100",
    rating: 4,
    text: "A visually stunning film with a compelling, if slightly predictable, plot. The performances were top-notch. Well worth a watch.",
    createdAt: "2024-05-21T18:22:00.000Z",
  },
  {
    id: "review-3",
    movieId: "movie-2",
    userId: "user-1",
    username: "Alice",
    userAvatar: "https://picsum.photos/seed/user1/100/100",
    rating: 3,
    text: "A decent entry into the genre. It has some exciting moments but ultimately doesn't bring anything new to the table.",
    createdAt: "2024-05-22T09:15:00.000Z",
  },
];

const movies: Movie[] = [
  {
    id: "movie-1",
    title: "Cosmic Odyssey",
    director: "Jane Doe",
    cast: ["John Smith", "Emily White", "Chris Green"],
    synopsis:
      "A team of astronauts embarks on a perilous journey to the edge of the galaxy, only to discover a secret that will change humanity forever. Cosmic Odyssey is a visually stunning and thought-provoking exploration of space, time, and the human spirit.",
    posterUrl: "https://picsum.photos/seed/movie1/400/600",
    releaseYear: 2023,
    genres: ["Sci-Fi", "Adventure"],
    averageRating: 4.5,
    reviews: reviews.filter((r) => r.movieId === "movie-1"),
  },
  {
    id: "movie-2",
    title: "Echoes of Yesterday",
    director: "Alan Smithee",
    cast: ["Maria Garcia", "David Chen", "Sarah Jenkins"],
    synopsis:
      "A historian discovers a hidden diary that reveals a forgotten love story from a bygone era. As she delves deeper, she finds her own life paralleling the past in uncanny ways. A touching and romantic tale of love and loss.",
    posterUrl: "https://picsum.photos/seed/movie2/400/600",
    releaseYear: 2022,
    genres: ["Romance", "Drama"],
    averageRating: 3.0,
    reviews: reviews.filter((r) => r.movieId === "movie-2"),
  },
  {
    id: "movie-3",
    title: "The Last Cipher",
    director: "Chen Li",
    cast: ["Ken Watanabe", "Rinko Kikuchi", "Tom Hardy"],
    synopsis:
      "In a world where all communication is monitored, a brilliant cryptographer creates an unbreakable code. Now, he's on the run from a shadowy organization that will stop at nothing to possess it. A high-octane thriller that will keep you on the edge of your seat.",
    posterUrl: "https://picsum.photos/seed/movie3/400/600",
    releaseYear: 2023,
    genres: ["Thriller", "Action"],
    averageRating: 4.2,
    reviews: [],
  },
  {
    id: "movie-4",
    title: "Sunken Treasures",
    director: "Sophie Dubois",
    cast: ["Léa Seydoux", "Omar Sy", "Vincent Cassel"],
    synopsis:
      "A group of deep-sea explorers searching for a legendary shipwreck finds more than they bargained for when they awaken a mythical creature from the abyss. An aquatic adventure filled with suspense and breathtaking visuals.",
    posterUrl: "https://picsum.photos/seed/movie4/400/600",
    releaseYear: 2021,
    genres: ["Adventure", "Horror"],
    averageRating: 3.8,
    reviews: [],
  },
  {
    id: "movie-5",
    title: "The Gilded Cage",
    director: "Bong Joon Ho",
    cast: ["Song Kang-ho", "Choi Woo-shik", "Park So-dam"],
    synopsis:
      "A satirical look at the lives of the ultra-rich, 'The Gilded Cage' follows a working-class family as they con their way into the service of a wealthy tech mogul, with darkly comedic consequences.",
    posterUrl: "https://picsum.photos/seed/movie5/400/600",
    releaseYear: 2024,
    genres: ["Comedy", "Drama", "Thriller"],
    averageRating: 4.9,
    reviews: [],
  },
  {
    id: "movie-6",
    title: "Cybernetic Dawn",
    director: "Alex Garland",
    cast: ["Alicia Vikander", "Oscar Isaac", "Domhnall Gleeson"],
    synopsis:
      "In a neon-drenched future, a detective must solve a series of murders seemingly committed by advanced AI. His investigation leads him to question the nature of consciousness and his own humanity.",
    posterUrl: "https://picsum.photos/seed/movie6/400/600",
    releaseYear: 2024,
    genres: ["Sci-Fi", "Thriller", "Mystery"],
    averageRating: 4.6,
    reviews: [],
  },
];

export async function getMovies(): Promise<Movie[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 100));
  return movies;
}

export async function getMovieById(id: string): Promise<Movie | undefined> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 100));
  return movies.find((movie) => movie.id === id);
}

export async function getGenres(): Promise<string[]> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  const allGenres = new Set(movies.flatMap((movie) => movie.genres));
  return Array.from(allGenres).sort();
}

export async function getUserById(id: string): Promise<User | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  const user = users.find((user) => user.id === id);
  if (user) {
    return {
      ...user,
      reviews: reviews.filter((r) => r.userId === id),
    };
  }
  return undefined;
}
