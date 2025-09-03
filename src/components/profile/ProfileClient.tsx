"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ReviewItem from "../reviews/ReviewItem";
import { Skeleton } from "../ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export default function ProfileClient() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
        <div>
            <div className="flex flex-col items-center text-center mb-12">
                <Skeleton className="h-32 w-32 rounded-full" />
                <Skeleton className="h-8 w-48 mt-4" />
                <Skeleton className="h-4 w-64 mt-2" />
            </div>
            <div className="space-y-6">
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-32 w-full" />
            </div>
        </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col items-center text-center mb-12">
        <Avatar className="h-32 w-32 mb-4 border-4 border-primary">
          <AvatarImage src={user.avatarUrl} alt={user.name} />
          <AvatarFallback className="text-5xl">{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <h1 className="font-headline text-4xl font-bold">{user.name}</h1>
        <p className="text-muted-foreground">{user.email}</p>
      </div>

      <Card>
        <CardHeader>
            <CardTitle className="font-headline text-2xl">Your Reviews</CardTitle>
        </CardHeader>
        <CardContent>
             {user.reviews && user.reviews.length > 0 ? (
                <div className="space-y-6">
                {user.reviews.map((review) => (
                    <ReviewItem key={review.id} review={review} />
                ))}
                </div>
            ) : (
                <p className="text-muted-foreground text-center py-8">
                You haven&apos;t written any reviews yet.
                </p>
            )}
        </CardContent>
      </Card>

    </div>
  );
}
