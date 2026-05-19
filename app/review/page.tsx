import { getCurrentUser } from "@/lib/auth/get-current-user";
import { getReviewQueue } from "@/lib/spaced-repetition/review-queue";
import { ReviewQueue } from "@/components/review/review-queue";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function ReviewPage() {
  const user = await getCurrentUser();
  const items = await getReviewQueue(user.id);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Spaced repetition review</h1>
        <p className="text-muted-foreground">
          Concepts below 70% mastery appear here. Score below 40% marks a weak area.
        </p>
      </div>
      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No concepts due for review.{" "}
          <Button asChild variant="link" className="h-auto p-0">
            <Link href="/roadmap">Continue on the roadmap</Link>
          </Button>
        </p>
      ) : (
        <ReviewQueue items={items} />
      )}
    </div>
  );
}
