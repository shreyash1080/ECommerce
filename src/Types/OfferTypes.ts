import { OfferTypeEnum } from "../Enums/OfferTypeEnum";

// This new type EXACTLY matches the shape of each object returned by the GraphQL query.
// It contains properties from both the Offer and the Tier.
export type OfferTier = {
    // Offer Properties
    offerId: number;
    offerName: string;
    offerType: OfferTypeEnum;
    cardName: string | null;
    endDate: any; // Or string/Date depending on your GraphQL scalar type

    // Tier Properties
    tierId: number;
    description: string | null;
    minQuantity: number | null;
    minPurchaseAmount: number | null;
    discountType: "FLAT" | "PERCENTAGE";
    discountValue: number;
    maxDiscountAmount: number | null;
};

// The GroupedOffer type now uses an array of the accurate ApiOfferData type
export type GroupedOffer = {
    offerId: number;
    offerName: string;
    offerType: OfferTypeEnum;
    cardName: string | null;
    tiers: OfferTier[];
};