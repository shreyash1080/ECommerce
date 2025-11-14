export interface  AddressFormValues {
    addressId?: number | null;
    orderId: number | null;
    userId: number | null;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    postalCode: string;
    country?: string;
  }