
export interface OrderAddressInput {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
    addressTypeId: number;
  }
  
  export interface OrderItemInput {
    productId: number;
    quantity: number;
    unitPrice: number;
    discountAmount?: number;
  }
  
  export interface OrderInput {
    customerId: number;
    orderAddresses: OrderAddressInput[];
    orderItems: OrderItemInput[];
    shippingAmount: number;
    shippingMethod: string;
    notes?: string;
  }
  