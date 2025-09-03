import type { Review } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { StarRating } from "@/components/shared/StarRating";
import { formatDistanceToNow } from "date-fns";

export default function ReviewItem({ review }: { review: Review }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar>
          <AvatarImage src={review.userAvatar} alt={review.username} />
          <AvatarFallback>{review.username.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="font-semibold">{review.username}</p>
          <p className="text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true })}
          </p>
        </div>
        <StarRating rating={review.rating} />
      </CardHeader>
      <CardContent>
        <p className="leading-relaxed">{review.text}</p>
      </CardContent>
    </Card>
  );
}
