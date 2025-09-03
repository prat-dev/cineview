export interface Review {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  movieId: string;
  rating: number;
  text: string;
  createdAt: string;
}

export interface Movie {
  id: string;
  title: string;
  director: string;
  cast: string[];
  synopsis:string;
  posterUrl: string;
  releaseYear: number;
  genres: string[];
  averageRating: number;
  reviews: Review[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl: string;
  reviews: Review[];
  watchlist: string[]; // array of movie ids
}
