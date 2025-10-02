import { OfferTypeEnum } from "../Enums/OfferTypeEnum";
import { GroupedOffer } from "../Types/OfferTypes";

export function getOfferSentence(offer: GroupedOffer): string {
    const firstTier = offer.tiers[0]; 

    if (!firstTier) {
        return "Offer details not available.";
    }

    switch (offer.offerType) {
        case OfferTypeEnum.COMBO_QUANTITY:
            return offer.tiers
                .map(tier => tier.description)
                .join('; ');

        case OfferTypeEnum.BANK_OFFER:
            const cashbackType = firstTier.discountType === 'PERCENTAGE' ? '%' : '₹';
            let sentence = `${firstTier.discountValue}${cashbackType} cashback on ${offer.cardName}`;
            if (firstTier.maxDiscountAmount) {
                sentence += ` up to ₹${firstTier.maxDiscountAmount}`;
            }
            return sentence;

        case OfferTypeEnum.FLAT_DISCOUNT:
            let flatSentence = `Flat ₹${firstTier.discountValue} off`;
            if (firstTier.minPurchaseAmount) {
                flatSentence += ` on orders above ₹${firstTier.minPurchaseAmount}`;
            }
            return flatSentence;
        
        default:
            return firstTier.description || offer.offerName;
    }
}