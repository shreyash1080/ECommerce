// src/types/offerTypes.ts

export interface Offer {
    offerId: number;
    offerName: string;
    offerDescription?: string | null;
    discountType: 'Percentage' | 'FixedAmount';
    discountValue: number;
    maxDiscountAmount?: number | null;
    minPurchaseValue?: number | null;
    minPurchaseQuantity?: number | null;
    offerCode?: string | null;
    isForAllProducts: boolean;
    isForCategory: boolean;
    categoryName?: string | null;
    isForProduct: boolean;
    productId?: number | null;
    isForBankCard: boolean;
    bankName?: string | null;
    cardType?: string | null;
    startDate: string; // Dates are strings in JSON
    endDate: string;
    isActive: boolean;
    createdDate: string;
  }