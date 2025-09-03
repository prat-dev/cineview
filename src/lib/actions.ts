"use server";

import { z } from "zod";
import { getReviewImprovementSuggestions } from "@/ai/flows/review-improvement-suggestions";
import { revalidatePath } from "next/cache";

const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  text: z.string().min(10, "Review must be at least 10 characters."),
});

export async function suggestImprovements(reviewText: string) {
  if (reviewText.length < 10) {
    return { error: "Review text is too short for suggestions." };
  }
  try {
    const result = await getReviewImprovementSuggestions({ reviewText });
    return { suggestions: result.suggestions };
  } catch (error) {
    console.error("Error fetching AI suggestions:", error);
    return { error: "Could not get suggestions at this time." };
  }
}

export async function submitReviewAction(
  movieId: string,
  formData: { rating: number; text: string }
) {
  const validatedFields = reviewSchema.safeParse(formData);

  if (!validatedFields.success) {
    return {
      error: "Invalid review data.",
    };
  }

  // In a real app, you would:
  // 1. Get the current user's ID
  // 2. Save the review to your database (e.g., Firestore)
  // 3. Update the movie's average rating
  console.log("Submitting review for movie:", movieId, validatedFields.data);

  // Revalidate the movie page to show the new review
  revalidatePath(`/movies/${movieId}`);
  
  return { success: true };
}

export async function toggleWatchlistAction(movieId: string, isInWatchlist: boolean) {
  // In a real app, you would:
  // 1. Get the current user's ID
  // 2. Add or remove the movieId from the user's watchlist in the database
  console.log(`Toggling watchlist for movie ${movieId}. Current status: ${isInWatchlist}. New status: ${!isInWatchlist}`);
  
  // Revalidate the user's profile if it shows the watchlist
  revalidatePath('/profile');
  
  return { success: true, newState: !isInWatchlist };
}
