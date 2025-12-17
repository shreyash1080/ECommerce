import ProgressBar from '../Common/ProgressBar';
import style from '../Styles/Review.module.css'


const ProductReview: React.FC =  () => {


    return (
        <div className={style.reviewContainer}>

            <div><p className={style.reviewTitle}>Ratings & Reviews</p></div>

            <div className={style.ratingReviewContainer}>
                <div className={style.reviewRatingText} >
                    <span className={style.reviewRatingCount}>4.3 ★</span>
                    <span className={style.reviewTotalCount}>1,799 Ratings &</span>
                    <span className={style.reviewTotalCount}>163 Reviews</span>
                </div>
            <div className={style.progressBarContainer}>
               <div className={style.progressBar}> <span>5★</span><ProgressBar value={90}  color={1}/></div>
               <div className={style.progressBar}> <span>4★</span><ProgressBar value={60}  color={1}/></div>
               <div className={style.progressBar}> <span>3★</span><ProgressBar value={40}  color={1}/></div>
               <div className={style.progressBar}> <span>2★</span><ProgressBar value={20}  color={2}/></div>
               <div className={style.progressBar}> <span>1★</span><ProgressBar value={10}  color={3}/></div>
            </div>

            </div>


            <div></div>
        </div>
    )

}

export default ProductReview;