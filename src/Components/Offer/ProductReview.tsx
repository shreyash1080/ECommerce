import { useParams } from "react-router-dom";
import ProgressBar from "../Common/ProgressBar";
import style from "../Styles/Review.module.css";
import { toast } from "react-toastify";
import { useEffect, useMemo, useState } from "react";
import { useGetProductReviewsQuery } from "../../Graphql/Query/getProductReviews.generated";

const ProductReview: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();

  const { data, error, loading } = useGetProductReviewsQuery({
    variables: {
      productId: Number(productId),
    },
  });
  const ratingSummary = data?.getProductReviews?.ratingSummary;
  const rating = data?.getProductReviews?.reviews;

  const ratingCounts = useMemo(() => {
    const breakdown = ratingSummary?.breakdown ?? [];

    const counts: Record<number, number> = {
      5: 0,
      4: 0,
      3: 0,
      2: 0,
      1: 0,
    };
    //set rating count to each start
    breakdown.forEach((b) => {
      counts[b.stars] = b.count;
    });

    return counts;
  }, [ratingSummary]);

  const totalReviews = ratingSummary?.totalReviews ?? 0;

  if (error) {
    //ERROR page
    //Temp
    toast.error("Something went wrong,Please refresh page.");
  }

  return (
    <div className={style.reviewContainer}>
      <div>
        <p className={style.reviewTitle}>Ratings & Reviews</p>
      </div>

      <div className={style.ratingReviewContainer}>
        <div className={style.reviewRatingText}>
          <span className={style.reviewRatingCount}>
            {data?.getProductReviews.ratingSummary?.avgRating} ★
          </span>
          <span className={style.reviewTotalCount}>
            {data?.getProductReviews.reviews.length} Ratings &
          </span>
          <span className={style.reviewTotalCount}> Reviews</span>
        </div>
        <div className={style.progressBarContainer}>
          {[5, 4, 3, 2, 1].map((star) => {
            const count = ratingCounts[star];
            const percentage = totalReviews
              ? Math.round((count / totalReviews) * 100)
              : 0;

            const color = star >= 4 ? 1 : star === 3 ? 2 : 3;

            return (
              <div key={star} className={style.progressBar}>
                <span>{star}★</span>
                <ProgressBar value={percentage} color={color} />
                <span className={style.count}>{count}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className={style.reviewList} >
        {rating?.map((review,item) => (
           review.title &&   review.reviewDescription && (  <div className={style.reviewListContainer}>
                <div className={style.reviewTitle}><span style={{backgroundColor: review.ratingValue >= 3 ? "#388f3d" :   review.ratingValue == 2 ? "#fe9e00" : "#fe6160" }}> {review.ratingValue} ★</span> {review.title}</div>
                 <div className={style.reviewDescription}>{review.reviewDescription}</div>
                 <div className={style.reviewReviewer}>{review.reviewerName} <svg width="14" height="14" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg" className="m0AJbz"><g><circle cx="6" cy="6" r="6" fill="#878787"></circle><path stroke="#FFF" stroke-width="1.5" d="M3 6l2 2 4-4" fill="#878787"></path></g></svg> <span className={style.reviewDate}>Certified Buyer, {review.reviewDate.split("T")[0]}</span></div>

                    
                </div>
               )


            )
        )}
      </div>
    </div>
  );
};

export default ProductReview;
