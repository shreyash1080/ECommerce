// src/components/AvailableOffers.tsx

import React, { useEffect, useState } from 'react';
import style from "../Styles/AvailableOffers.module.css";
import { useParams } from 'react-router-dom';
import { useGetProductOffersLazyQuery } from '../../Graphql/Generated/getAvailableOffers.generated';
import { toast } from 'react-toastify';
import { Offer } from '../../Types/OfferTypes';
import { getOfferSentence } from '../../Utils/offerUtils';
import PriceTag from '../../assets/icons8-price-tag-50.png';

function AvailableOffers() {
    const { productId } = useParams<{ productId: string }>();
    const [allOffers, setAllOffers] = useState<Offer[]>([]);
    const [displayedOffers, setDisplayedOffers] = useState<Offer[]>([]);
    const [retryCount, setRetryCount] = useState(0);
    const maxRetries = 3;

    const [getOffer, { data, loading, error }] = useGetProductOffersLazyQuery({
        variables: { productId: parseInt(productId || "0") },
        fetchPolicy: 'network-only'
    });

    useEffect(() => {
        if (!productId) return;
        getOffer();
    }, [productId, getOffer]);

    useEffect(() => {
        // FIX: Using the correct data path 'GetProductOffers' to match the hook
        const offersData = data?.GetAvailableOffers?.data;
        const priorityNames = ['Bank Offer', 'Special Price'];

        if (data?.GetAvailableOffers?.success && offersData) {
            const sortedOffers = offersData
                // FIX: Added the type guard to fix the 'possibly null' errors
                .filter((offer): offer is Offer => !!offer)
                .sort((a, b) => {
                    const aIsPriority = priorityNames.includes(a.offerName);
                    const bIsPriority = priorityNames.includes(b.offerName);
                    if (aIsPriority && !bIsPriority) return -1;
                    if (!aIsPriority && bIsPriority) return 1;
                    return 0;
                });
            
            // Store the complete, sorted list
            setAllOffers(sortedOffers);
            
            // Store the initial slice for display (removed 'as any')
            setDisplayedOffers(sortedOffers.slice(0, 4));
        }
    }, [data]);

    const handleShowMore = () => {
        setDisplayedOffers(allOffers);
    };

    // Retry logic
    useEffect(() => {
        if (error && retryCount < maxRetries) {
            const timeout = setTimeout(() => {
                setRetryCount(prev => prev + 1);
                getOffer();
            }, 1000 * (retryCount + 1));
            return () => clearTimeout(timeout);
        } else if (error && retryCount >= maxRetries) {
            toast.error("Failed to load offers after multiple attempts.");
        }
    }, [error, retryCount, getOffer]);

    // FIX: Using 'displayedOffers' for loading and empty checks
    if (loading && displayedOffers.length === 0) return <div>Loading Available Offers...</div>;
    if (data?.GetAvailableOffers?.success === false && displayedOffers.length === 0) {
        return <div>No offers available for this product.</div>;
    }
 
    return (
        <div className={style.offersContainer}>
           <strong>
           Available offers
           </strong>
            {/* FIX: Mapping over 'displayedOffers' */}
            {displayedOffers.map((offer) => (
                <div key={offer.offerId} className={style.offerCard}>
                    <div className={style.offerIcon}>
                        <img src={PriceTag} alt='' width={22} height={22} />
                    </div>
                    <div className={style.offerDetails}>
                        <p className={style.offerLine}>
                            <strong className={style.offerName}>{offer.offerName}</strong>
                            <span className={style.offerDescription}>{getOfferSentence(offer)}</span>
                            <span className={style.tnc}>T&C</span>
                        </p>
                    </div>
                </div>
            ))}
            
            {/* FIX: Conditionally render the 'more' button with the correct onClick handler */}
            {allOffers.length > 4 && displayedOffers.length <= 4 && (
                <span className={style.more} onClick={handleShowMore}>
                    + {allOffers.length - 4} more offers
                </span>
            )}
        </div>
    );
}

export default AvailableOffers;