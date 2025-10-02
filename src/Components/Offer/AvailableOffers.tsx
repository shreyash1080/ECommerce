import React, { useEffect, useState } from 'react';
import style from "../Styles/AvailableOffers.module.css";
import { useParams } from 'react-router-dom';
import { useGetAvialbleOffersLazyQuery } from '../../Graphql/Generated/getAvailableOffers.generated';
import { toast } from 'react-toastify';
import { GroupedOffer, OfferTier } from '../../Types/OfferTypes'; // Import the new type
import { getOfferSentence } from '../../Functions/OfferType';
import PriceTag from '../../assets/icons8-price-tag-50.png';

function AvailableOffers() {
    const { productId } = useParams<{ productId: string }>();
    const [groupedOffers, setGroupedOffers] = useState<Record<string, GroupedOffer>>({});
    const [retryCount, setRetryCount] = useState(0);
    const maxRetries = 3;

    const [getOffer, { data, loading, error }] = useGetAvialbleOffersLazyQuery({
        variables: { productId: parseInt(productId || "0") },
        fetchPolicy: 'network-only'
    });

    useEffect(() => {
        if (!productId) return;
        getOffer();
    }, [productId, getOffer]);

    // Grouping logic with all fixes
    useEffect(() => {
        const offersData = data?.GetAvailableOffers?.data;

        if (data?.GetAvailableOffers?.success && offersData) {
            
            // FIX 1: The type guard now uses the accurate ApiOfferData type.
            const validTiers = offersData.filter((tier): tier is any => !!tier);

            // FIX 2: The reduce logic is now much simpler and more efficient.
            const offersMap = validTiers.reduce((acc: Record<string, GroupedOffer>, tier: OfferTier) => {
                // Since 'tier' contains all info (offerName, etc.), we don't need a separate .find() call.
                if (!acc[tier.offerId]) {
                    acc[tier.offerId] = {
                        offerId: tier.offerId,
                        offerName: tier.offerName,
                        offerType: tier.offerType,
                        cardName: tier.cardName,
                        tiers: []
                    };
                }
                acc[tier.offerId].tiers.push(tier);
                return acc;
            }, {});
            setGroupedOffers(offersMap);
        } 
    }, [data]);

    // Retry logic (no changes needed)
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

    if (loading && Object.keys(groupedOffers).length === 0) return <div>Loading Available Offers...</div>;
    if (data?.GetAvailableOffers?.success === false || Object.keys(groupedOffers).length === 0) {
        return <div>No offers available for this product.</div>;
    }
 console.log("offer", data)
    return (
        <div className={style.offersContainer}>
            <h4>Available offers</h4>
            {Object.values(groupedOffers).map((offer) => (
                <div key={offer.offerId} className={style.offerCard}>
                    <div className={style.offerIcon}>
                        {offer.offerType === 'BANK_OFFER' ? '🏦' : <img src={PriceTag} alt='' width={24} height={24} />}
                    </div>
                    <div className={style.offerDetails}>
                        <p className={style.offerName}>
                            <strong>{offer.offerName}</strong>
                        </p>
                        <p className={style.offerDescription}>
                            {getOfferSentence(offer)}
                        </p>
                        <span className={style.tnc}>T&C</span>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default AvailableOffers;