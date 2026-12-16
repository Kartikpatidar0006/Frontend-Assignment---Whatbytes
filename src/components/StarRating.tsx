import { Star } from "lucide-react";

type StarRatingSize = "sm" | "md" | "lg";

interface StarRatingProps {
  rating: number;
  size?: StarRatingSize;
}

const starSizes: Record<StarRatingSize, string> = {
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
};

export default function StarRating({
  rating,
  size = "md",
}: StarRatingProps) {
  const boundedRating = Math.min(5, Math.max(0, rating));
  const starSize = starSizes[size];

  return (
    <div
      aria-label={`${boundedRating.toFixed(1)} out of 5 stars`}
      className="inline-flex items-center gap-0.5"
      role="img"
    >
      {Array.from({ length: 5 }, (_, index) => {
        const fill = Math.min(1, Math.max(0, boundedRating - index));

        return (
          <span
            aria-hidden="true"
            className={`relative inline-flex ${starSize}`}
            key={index}
          >
            <Star
              className={`absolute inset-0 ${starSize} text-gray-300`}
              fill="currentColor"
              strokeWidth={1.5}
            />
            {fill > 0 && (
              <span
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${fill * 100}%` }}
              >
                <Star
                  className={`${starSize} text-[#2F5D9E]`}
                  fill="currentColor"
                  strokeWidth={1.5}
                />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}
