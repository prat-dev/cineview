"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, Wand2, Loader2 } from "lucide-react";
import { suggestImprovements, submitReviewAction } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  rating: z.number().min(1, "Please select a rating.").max(5),
  text: z.string().min(10, "Review must be at least 10 characters long."),
});

export default function ReviewForm({ movieId }: { movieId: string }) {
  const { toast } = useToast();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [suggestions, setSuggestions] = useState("");
  const [isSuggesting, startSuggestingTransition] = useTransition();
  const [isSubmitting, startSubmittingTransition] = useTransition();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      rating: 0,
      text: "",
    },
  });

  const handleSuggest = () => {
    const reviewText = form.getValues("text");
    if (reviewText.length < 10) {
      form.setError("text", {
        message: "Write a bit more before getting suggestions.",
      });
      return;
    }
    startSuggestingTransition(async () => {
      setSuggestions("");
      const result = await suggestImprovements(reviewText);
      if (result.suggestions) {
        setSuggestions(result.suggestions);
      } else if (result.error) {
        toast({ variant: "destructive", title: "Error", description: result.error });
      }
    });
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    startSubmittingTransition(async () => {
      const result = await submitReviewAction(movieId, values);
      if (result.success) {
        toast({ title: "Review Submitted!", description: "Thank you for your feedback." });
        form.reset();
        setRating(0);
        setSuggestions("");
      } else {
        toast({ variant: "destructive", title: "Submission Failed", description: result.error });
      }
    });
  };

  return (
    <Card className="mb-8 border-primary/20">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Write Your Review</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Rating</FormLabel>
                  <FormControl>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-8 h-8 cursor-pointer transition-colors ${
                            (hoverRating || rating) >= star
                              ? "text-yellow-400 fill-yellow-400"
                              : "text-muted-foreground/50 hover:text-muted-foreground"
                          }`}
                          onClick={() => {
                            field.onChange(star);
                            setRating(star);
                          }}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                        />
                      ))}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="text"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Review</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Share your thoughts on the movie... what you liked, what you didn't, and why."
                      {...field}
                      rows={6}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Separator />

            <div className="flex flex-wrap items-center justify-between gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={handleSuggest}
                disabled={isSuggesting}
              >
                {isSuggesting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Improve with AI
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Submit Review
              </Button>
            </div>
            {suggestions && (
              <div className="mt-4 p-4 bg-accent/20 border border-accent rounded-md">
                <h4 className="font-semibold flex items-center gap-2 mb-2">
                  <Wand2 className="w-4 h-4 text-primary" /> AI Suggestions
                </h4>
                <p className="text-sm whitespace-pre-wrap font-body leading-relaxed">{suggestions}</p>
                <Button
                  variant="link"
                  size="sm"
                  className="mt-2 px-0"
                  onClick={() => form.setValue("text", suggestions, { shouldValidate: true })}
                >
                  Use this text
                </Button>
              </div>
            )}
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
