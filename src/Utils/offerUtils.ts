// src/utils/offerUtils.ts

import { Offer } from '../Types/OfferTypes';

export function getOfferSentence(offer: Offer): string {
  if (!offer) {
    return "Offer not available.";
  }

  // Use the camelCase 'offer.offerName' to decide how to build the sentence
  switch (offer.offerName) {
    case 'Bank Offer': {
      const parts: string[] = [];

      if (offer.discountType === 'Percentage') {
        // Use camelCase 'discountValue'
        parts.push(`${offer.discountValue}% cashback`);
      } else {
        parts.push(`₹${offer.discountValue} cashback`);
      }
      
      if (offer.bankName && offer.cardType) {
        parts.push(`on ${offer.bankName} ${offer.cardType}`);
      }
      
      if (offer.maxDiscountAmount) {
        parts.push(`up to ₹${offer.maxDiscountAmount}`);
      }

      return parts.join(" ");
    }
    
    // Add other cases here as needed...
    
    default:
      // A fallback using the correct camelCase properties
      if (offer.discountType === 'FixedAmount') {
        return `Get extra ₹${offer.discountValue} off`;
      } else {
        return `Get extra ${offer.discountValue}% off`;
      }
  }
}