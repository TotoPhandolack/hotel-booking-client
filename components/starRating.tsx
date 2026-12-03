import { useState } from "react";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";

type StarRatingProps = {
  totalStars?: number;
};

export default function StarRating({ totalStars = 5 }: StarRatingProps) {
  const [rating, setRating] = useState<number>(0);
  const [hover, setHover] = useState<number>(0);

  return (
    <div className="mt-5 flex items-center space-x-2">
      <div className="flex items-center space-x-1">
        {[...Array(totalStars)].map((_, index) => {
          const starValue = index + 1;

          return (
            <span
              key={index}
              className="cursor-pointer transition-all"
              onMouseEnter={() => setHover(starValue)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(starValue)}
            >
              {starValue <= (hover || rating) ? (
                <AiFillStar size={22} className="text-yellow-400" />
              ) : (
                <AiOutlineStar size={22} className="text-muted-foreground" />
              )}
            </span>
          );
        })}
      </div>
      <p className="text-sm font-semibold text-foreground">
        {rating > 0 ? `( ${rating} / ${totalStars} )` : `( 0 / ${totalStars} )`}
      </p>
    </div>
  );
}
