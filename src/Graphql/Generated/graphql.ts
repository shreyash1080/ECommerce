export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  Byte: { input: any; output: any; }
  ByteArray: { input: any; output: any; }
  DateTime: { input: any; output: any; }
  Decimal: { input: any; output: any; }
  Long: { input: any; output: any; }
  Upload: { input: any; output: any; }
};

export type AddProductImageInput = {
  id?: InputMaybe<Scalars['Int']['input']>;
  imageData?: InputMaybe<Array<Scalars['ByteArray']['input']>>;
  /** The MIME type of the image, e.g. image/png. */
  mimeType: Scalars['String']['input'];
  /** The ID of the product to which this image belongs. */
  productId: Scalars['Int']['input'];
};

export type AddProductInput = {
  /** The category of the product. */
  category?: InputMaybe<Scalars['String']['input']>;
  /** The creation date of the product. */
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  /** The description of the product. */
  description?: InputMaybe<Scalars['String']['input']>;
  /** The discount on the product. */
  discount?: InputMaybe<Scalars['Decimal']['input']>;
  id?: InputMaybe<Scalars['Int']['input']>;
  /** Indicates if the product is available. */
  isAvailable: Scalars['Boolean']['input'];
  /** The name of the product. */
  name: Scalars['String']['input'];
  /** The price of the product. */
  price: Scalars['Decimal']['input'];
  /** The Unique ID of the product. */
  skuID?: InputMaybe<Scalars['String']['input']>;
  /** The stock quantity of the product. */
  stock: Scalars['Int']['input'];
  /** The supplier of the product. */
  supplier?: InputMaybe<Scalars['String']['input']>;
  /** The ID of the user associated with the product. */
  userId?: InputMaybe<Scalars['Int']['input']>;
};

export type AddressInput = {
  /** Primary address line. */
  addressLine1: Scalars['String']['input'];
  /** Secondary address line (optional). */
  addressLine2?: InputMaybe<Scalars['String']['input']>;
  /** City of the address. */
  city: Scalars['String']['input'];
  /** The email address of the user. */
  email: Scalars['String']['input'];
  /** The first name of the user. */
  firstName: Scalars['String']['input'];
  /** The last name of the user. */
  lastName: Scalars['String']['input'];
  /** The phone number of the user. */
  phone: Scalars['String']['input'];
  /** Postal code. */
  postalCode: Scalars['String']['input'];
  /** State of the address. */
  state: Scalars['String']['input'];
  /** The ID of the user associated with this address. */
  userId: Scalars['ID']['input'];
};

export type AddressModel = {
  __typename?: 'AddressModel';
  addressId: Scalars['Long']['output'];
  addressLine1: Scalars['String']['output'];
  addressLine2?: Maybe<Scalars['String']['output']>;
  city: Scalars['String']['output'];
  country?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  lastName: Scalars['String']['output'];
  phone: Scalars['String']['output'];
  postalCode: Scalars['String']['output'];
  state: Scalars['String']['output'];
  userId: Scalars['Long']['output'];
};

export type AddressTypeModel = {
  __typename?: 'AddressTypeModel';
  addressTypeId: Scalars['Byte']['output'];
  name: Scalars['String']['output'];
  orderAddresses: Array<OrderAddressModel>;
};

/** Defines when a policy shall be executed. */
export enum ApplyPolicy {
  /** After the resolver was executed. */
  AfterResolver = 'AFTER_RESOLVER',
  /** Before the resolver was executed. */
  BeforeResolver = 'BEFORE_RESOLVER',
  /** The policy is applied in the validation step before the execution. */
  Validation = 'VALIDATION'
}

export type AttributeFilterInput = {
  key: Scalars['String']['input'];
  values: Array<Scalars['String']['input']>;
};

export type AvailableOffersInput = {
  /** The Product ID to fetch offers for */
  productId: Scalars['Int']['input'];
};

export type AvailableOffersModel = {
  __typename?: 'AvailableOffersModel';
  bankName?: Maybe<Scalars['String']['output']>;
  cardType?: Maybe<Scalars['String']['output']>;
  categoryName?: Maybe<Scalars['String']['output']>;
  createdDate: Scalars['DateTime']['output'];
  discountType: Scalars['String']['output'];
  discountValue: Scalars['Decimal']['output'];
  endDate: Scalars['DateTime']['output'];
  isActive: Scalars['Boolean']['output'];
  isForAllProducts: Scalars['Boolean']['output'];
  isForBankCard: Scalars['Boolean']['output'];
  isForCategory: Scalars['Boolean']['output'];
  isForProduct: Scalars['Boolean']['output'];
  maxDiscountAmount?: Maybe<Scalars['Decimal']['output']>;
  minPurchaseQuantity?: Maybe<Scalars['Int']['output']>;
  minPurchaseValue?: Maybe<Scalars['Decimal']['output']>;
  offerCode?: Maybe<Scalars['String']['output']>;
  offerDescription?: Maybe<Scalars['String']['output']>;
  offerId: Scalars['Int']['output'];
  offerName: Scalars['String']['output'];
  productId?: Maybe<Scalars['Int']['output']>;
  startDate: Scalars['DateTime']['output'];
};

export type DashboardWidgetModel = {
  __typename?: 'DashboardWidgetModel';
  activeFrom?: Maybe<Scalars['DateTime']['output']>;
  activeTo?: Maybe<Scalars['DateTime']['output']>;
  categories: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  isActive: Scalars['Boolean']['output'];
  limit: Scalars['Int']['output'];
  sortOrder: Scalars['Int']['output'];
  title: Scalars['String']['output'];
  widgetType: Scalars['String']['output'];
};

export type EcomAdminPromotionalContentModel = {
  __typename?: 'EcomAdminPromotionalContentModel';
  category: Scalars['String']['output'];
  displayLocation: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  imageData: Scalars['String']['output'];
  mimeType: Scalars['String']['output'];
  promotionalType: Scalars['String']['output'];
};

export type EcomProductInput = {
  avgRating: Scalars['Decimal']['input'];
  /** Catogory Of image */
  category: Scalars['String']['input'];
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  discount?: InputMaybe<Scalars['Decimal']['input']>;
  id?: InputMaybe<Scalars['Int']['input']>;
  isAvailable: Scalars['Boolean']['input'];
  name: Scalars['String']['input'];
  price: Scalars['Decimal']['input'];
  productAttributes?: InputMaybe<Array<ProductAttributeInput>>;
  productImages?: InputMaybe<Array<GetProductImageModelInput>>;
  reviewCount: Scalars['Int']['input'];
  skuID: Scalars['String']['input'];
  stock: Scalars['Int']['input'];
  supplier: Scalars['String']['input'];
};

export type EcomProductModel = {
  __typename?: 'EcomProductModel';
  avgRating: Scalars['Decimal']['output'];
  category?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  discount?: Maybe<Scalars['Decimal']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  isAvailable: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  price: Scalars['Decimal']['output'];
  productAttributes?: Maybe<Array<ProductAttributesModel>>;
  productImages?: Maybe<Array<GetProductImageModel>>;
  reviewCount: Scalars['Int']['output'];
  skuID: Scalars['String']['output'];
  stock: Scalars['Int']['output'];
  supplier: Scalars['String']['output'];
};

export type EcomUserInput = {
  /** The email address of the user. */
  email: Scalars['String']['input'];
  /** The first name of the user. */
  firstName: Scalars['String']['input'];
  /** The last name of the user. */
  lastName: Scalars['String']['input'];
  /** The password for the user account. */
  password: Scalars['String']['input'];
  /** The phone number of the user. */
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<Scalars['String']['input']>;
};

export type GetProductImageModel = {
  __typename?: 'GetProductImageModel';
  id?: Maybe<Scalars['Int']['output']>;
  imageData?: Maybe<Scalars['String']['output']>;
  mimeType?: Maybe<Scalars['String']['output']>;
  productId?: Maybe<Scalars['Int']['output']>;
};

export type GetProductImageModelInput = {
  id?: InputMaybe<Scalars['Int']['input']>;
  imageData?: InputMaybe<Scalars['String']['input']>;
  mimeType?: InputMaybe<Scalars['String']['input']>;
  productId?: InputMaybe<Scalars['Int']['input']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  AddAdminDashUsersAsync: ServiceResponseOfResponseUserModel;
  AddEcomUsersAsync: ServiceResponseOfResponseUserModel;
  addAddress: ServiceResponseOfAddressModel;
  addProduct: ServiceResponseOfProductModel;
  addReview: ServiceResponseOfBoolean;
  createOrder: ServiceResponseOfOrderModel;
  deleteProduct: ServiceResponseOfString;
  updateOrderStatus: ServiceResponseOfBoolean;
  updateProduct: ServiceResponseOfUpdateProductModel;
  uploadProductImage: ServiceResponseOfProductImage;
};


export type MutationAddAdminDashUsersAsyncArgs = {
  userInput: EcomUserInput;
};


export type MutationAddEcomUsersAsyncArgs = {
  userInput: EcomUserInput;
};


export type MutationAddAddressArgs = {
  address: AddressInput;
};


export type MutationAddProductArgs = {
  productAttributesModels: Array<ProductAttributeInput>;
  productModel: AddProductInput;
};


export type MutationAddReviewArgs = {
  files: Array<Scalars['Upload']['input']>;
  productReview: ProductReviewInput;
};


export type MutationCreateOrderArgs = {
  orderInput: OrderInput;
};


export type MutationDeleteProductArgs = {
  productId: Scalars['Int']['input'];
};


export type MutationUpdateOrderStatusArgs = {
  orderId: Scalars['Long']['input'];
  orderStatusId: Scalars['Byte']['input'];
};


export type MutationUpdateProductArgs = {
  updateProductModel: UpdateProductModelInput;
};


export type MutationUploadProductImageArgs = {
  file: Scalars['Upload']['input'];
  productId: Scalars['Int']['input'];
};

export type OrderAddressInput = {
  addressLine1: Scalars['String']['input'];
  addressLine2?: InputMaybe<Scalars['String']['input']>;
  addressTypeId: Scalars['Byte']['input'];
  city: Scalars['String']['input'];
  country: Scalars['String']['input'];
  email: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  phone: Scalars['String']['input'];
  postalCode: Scalars['String']['input'];
  state: Scalars['String']['input'];
  userAddressId?: InputMaybe<Scalars['ID']['input']>;
};

export type OrderAddressModel = {
  __typename?: 'OrderAddressModel';
  addressId: Scalars['Long']['output'];
  addressLine1: Scalars['String']['output'];
  addressLine2?: Maybe<Scalars['String']['output']>;
  addressType: AddressTypeModel;
  addressTypeId: Scalars['Byte']['output'];
  city: Scalars['String']['output'];
  country: Scalars['String']['output'];
  email: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  lastName: Scalars['String']['output'];
  order: OrderModel;
  orderId: Scalars['Long']['output'];
  phone: Scalars['String']['output'];
  postalCode: Scalars['String']['output'];
  state: Scalars['String']['output'];
  userAddressId?: Maybe<Scalars['Long']['output']>;
};

export type OrderDetailsResponse = {
  __typename?: 'OrderDetailsResponse';
  address?: Maybe<OrderAddressModel>;
  customerId: Scalars['Long']['output'];
  items: Array<OrderItemResponse>;
  orderDate: Scalars['DateTime']['output'];
  orderId: Scalars['Long']['output'];
  orderStatusId: Scalars['Byte']['output'];
  paymentStatusId: Scalars['Byte']['output'];
  shippingAmount: Scalars['Decimal']['output'];
  shippingMethod?: Maybe<Scalars['String']['output']>;
};

export type OrderInput = {
  customerId: Scalars['ID']['input'];
  notes?: InputMaybe<Scalars['String']['input']>;
  orderAddresses: Array<OrderAddressInput>;
  orderItems: Array<OrderItemInput>;
  shippingAmount: Scalars['Decimal']['input'];
  shippingMethod?: InputMaybe<Scalars['String']['input']>;
};

export type OrderItemInput = {
  discountAmount?: InputMaybe<Scalars['Decimal']['input']>;
  productId: Scalars['ID']['input'];
  quantity: Scalars['Int']['input'];
  taxAmount?: InputMaybe<Scalars['Decimal']['input']>;
  unitPrice: Scalars['Decimal']['input'];
  variantId?: InputMaybe<Scalars['ID']['input']>;
};

export type OrderItemModel = {
  __typename?: 'OrderItemModel';
  discountAmount: Scalars['Decimal']['output'];
  order: OrderModel;
  orderId: Scalars['Long']['output'];
  orderItemId: Scalars['Long']['output'];
  productId: Scalars['Long']['output'];
  quantity: Scalars['Int']['output'];
  taxAmount: Scalars['Decimal']['output'];
  unitPrice: Scalars['Decimal']['output'];
  variantId?: Maybe<Scalars['Long']['output']>;
};

export type OrderItemResponse = {
  __typename?: 'OrderItemResponse';
  category?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  imageBase64?: Maybe<Scalars['String']['output']>;
  mimeType?: Maybe<Scalars['String']['output']>;
  orderItemId: Scalars['Long']['output'];
  productId: Scalars['Long']['output'];
  productName: Scalars['String']['output'];
  quantity: Scalars['Int']['output'];
  supplier?: Maybe<Scalars['String']['output']>;
  unitPrice: Scalars['Decimal']['output'];
};

export type OrderModel = {
  __typename?: 'OrderModel';
  customerId: Scalars['Long']['output'];
  notes?: Maybe<Scalars['String']['output']>;
  orderAddresses: Array<OrderAddressModel>;
  orderDate: Scalars['DateTime']['output'];
  orderId: Scalars['Long']['output'];
  orderItems: Array<OrderItemModel>;
  orderPayments: Array<OrderPaymentModel>;
  orderStatus: OrderStatusTypeModel;
  orderStatusHistories: Array<OrderStatusHistoryModel>;
  orderStatusId: Scalars['Byte']['output'];
  paymentMethod: PaymentMethodTypeModel;
  paymentMethodId: Scalars['Byte']['output'];
  paymentStatus: PaymentStatusTypeModel;
  paymentStatusId: Scalars['Byte']['output'];
  shippingAmount: Scalars['Decimal']['output'];
  shippingMethod?: Maybe<Scalars['String']['output']>;
  trackingNumber?: Maybe<Scalars['String']['output']>;
};

export type OrderPaymentModel = {
  __typename?: 'OrderPaymentModel';
  amount: Scalars['Decimal']['output'];
  currency: Scalars['String']['output'];
  order: OrderModel;
  orderId: Scalars['Long']['output'];
  paymentDate: Scalars['DateTime']['output'];
  paymentGateway: Scalars['String']['output'];
  paymentId: Scalars['Long']['output'];
  paymentMethodDetails?: Maybe<Scalars['String']['output']>;
  paymentStatus: PaymentStatusTypeModel;
  paymentStatusId: Scalars['Byte']['output'];
  transactionId: Scalars['String']['output'];
};

export type OrderStatusHistoryModel = {
  __typename?: 'OrderStatusHistoryModel';
  changedBy: Scalars['String']['output'];
  historyId: Scalars['Long']['output'];
  notes?: Maybe<Scalars['String']['output']>;
  order: OrderModel;
  orderId: Scalars['Long']['output'];
  orderStatus: OrderStatusTypeModel;
  orderStatusId: Scalars['Byte']['output'];
  statusDate: Scalars['DateTime']['output'];
};

export type OrderStatusTypeModel = {
  __typename?: 'OrderStatusTypeModel';
  name: Scalars['String']['output'];
  orderStatusHistories: Array<OrderStatusHistoryModel>;
  orderStatusId: Scalars['Byte']['output'];
  orders: Array<OrderModel>;
};

export type PaginatedResultOfEcomProductModel = {
  __typename?: 'PaginatedResultOfEcomProductModel';
  hasNextPage: Scalars['Boolean']['output'];
  hasPreviousPage: Scalars['Boolean']['output'];
  items: Array<EcomProductModel>;
  pageNumber: Scalars['Int']['output'];
  pageSize: Scalars['Int']['output'];
  totalCount: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type PaymentMethodTypeModel = {
  __typename?: 'PaymentMethodTypeModel';
  name: Scalars['String']['output'];
  orders: Array<OrderModel>;
  paymentMethodId: Scalars['Byte']['output'];
};

export type PaymentStatusTypeModel = {
  __typename?: 'PaymentStatusTypeModel';
  name: Scalars['String']['output'];
  orderPayments: Array<OrderPaymentModel>;
  orders: Array<OrderModel>;
  paymentStatusId: Scalars['Byte']['output'];
};

export type Product = {
  __typename?: 'Product';
  category?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  discount?: Maybe<Scalars['Decimal']['output']>;
  /** The unique identifier of the product */
  id?: Maybe<Scalars['Int']['output']>;
  isAvailable?: Maybe<Scalars['Boolean']['output']>;
  /** This is Product */
  name?: Maybe<Scalars['String']['output']>;
  /** This is price feild */
  price?: Maybe<Scalars['Decimal']['output']>;
  productImageId?: Maybe<Scalars['Int']['output']>;
  productImages: Array<ProductImage>;
  skuID?: Maybe<Scalars['String']['output']>;
  stock?: Maybe<Scalars['Int']['output']>;
  supplier?: Maybe<Scalars['String']['output']>;
  userId?: Maybe<Scalars['Int']['output']>;
};

export type ProductAttributeInput = {
  attributeName: Scalars['String']['input'];
  attributeValue: Scalars['String']['input'];
};

export type ProductAttributesModel = {
  __typename?: 'ProductAttributesModel';
  attributeName: Scalars['String']['output'];
  attributeValue: Scalars['String']['output'];
  id: Scalars['Long']['output'];
  productId: Scalars['Long']['output'];
};

export type ProductFilterInput = {
  attributes?: InputMaybe<Array<AttributeFilterInput>>;
  isAvailable?: InputMaybe<Scalars['Boolean']['input']>;
  maxPrice?: InputMaybe<Scalars['Decimal']['input']>;
  minPrice?: InputMaybe<Scalars['Decimal']['input']>;
  searchQuery?: InputMaybe<Scalars['String']['input']>;
};

export type ProductImage = {
  __typename?: 'ProductImage';
  id: Scalars['Int']['output'];
  imageData?: Maybe<Array<Scalars['ByteArray']['output']>>;
  mimeType?: Maybe<Scalars['String']['output']>;
  product?: Maybe<Product>;
  productId?: Maybe<Scalars['Int']['output']>;
};

export type ProductModel = {
  __typename?: 'ProductModel';
  category?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  discount?: Maybe<Scalars['Decimal']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  isAvailable: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  price: Scalars['Decimal']['output'];
  skuID: Scalars['String']['output'];
  stock: Scalars['Int']['output'];
  supplier: Scalars['String']['output'];
  userId: Scalars['Int']['output'];
};

export type ProductRatingSummaryDto = {
  __typename?: 'ProductRatingSummaryDto';
  avgRating: Scalars['Decimal']['output'];
  breakdown?: Maybe<Array<RatingBreakdownDto>>;
  totalReviews: Scalars['Int']['output'];
};

export type ProductReviewDto = {
  __typename?: 'ProductReviewDto';
  productId: Scalars['Int']['output'];
  ratingValue: Scalars['Byte']['output'];
  reviewDate: Scalars['DateTime']['output'];
  reviewDescription?: Maybe<Scalars['String']['output']>;
  reviewId: Scalars['Int']['output'];
  reviewerName: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type ProductReviewInput = {
  createdDate?: InputMaybe<Scalars['DateTime']['input']>;
  isApproved?: InputMaybe<Scalars['Boolean']['input']>;
  orderItemId?: InputMaybe<Scalars['ID']['input']>;
  productId: Scalars['ID']['input'];
  ratingValue: Scalars['Byte']['input'];
  reviewDescription?: InputMaybe<Scalars['String']['input']>;
  reviewImages?: InputMaybe<Array<ReviewImageInput>>;
  title: Scalars['String']['input'];
  userId: Scalars['ID']['input'];
};

export type ProductReviewsGraphResponse = {
  __typename?: 'ProductReviewsGraphResponse';
  ratingSummary?: Maybe<ProductRatingSummaryDto>;
  reviews: Array<ProductReviewDto>;
};

export type Query = {
  __typename?: 'Query';
  GetAdminDashUserLoginAsync: Scalars['String']['output'];
  GetAvailableOffers: ServiceResponseOfListOfAvailableOffersModel;
  GetDashboardLayoutAsync: ServiceResponseOfListOfDashboardWidgetModel;
  GetEcomAdminPromotionalContentsAsync: ServiceResponseOfListOfEcomAdminPromotionalContentModel;
  GetEcomProductByIdAsync: ServiceResponseOfEcomProductModel;
  GetEcomProductsAsync: ServiceResponseOfListOfEcomProductModel;
  GetOrdersBySellerId: ServiceResponseOfIEnumerableOfOrderModel;
  GetOrdersForUser: ServiceResponseOfListOfOrderDetailsResponse;
  GetProductsAsync: Array<ProductModel>;
  GetProductsWithFilterAsync: ServiceResponseOfPaginatedResultOfEcomProductModel;
  GetSearchProductAsync: ServiceResponseOfListOfSearchProductModel;
  GetUserAddressesAsync: ServiceResponseOfListOfAddressModel;
  GetUserLoginAsync: Scalars['String']['output'];
  getProductReviews: ProductReviewsGraphResponse;
};


export type QueryGetAdminDashUserLoginAsyncArgs = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type QueryGetAvailableOffersArgs = {
  productId: Scalars['Int']['input'];
};


export type QueryGetEcomAdminPromotionalContentsAsyncArgs = {
  displayLocation: Scalars['String']['input'];
};


export type QueryGetEcomProductByIdAsyncArgs = {
  productId: Scalars['Int']['input'];
};


export type QueryGetEcomProductsAsyncArgs = {
  category: Array<Scalars['String']['input']>;
  limit: Scalars['Int']['input'];
};


export type QueryGetOrdersBySellerIdArgs = {
  sellerId: Scalars['Int']['input'];
};


export type QueryGetOrdersForUserArgs = {
  userId: Scalars['Long']['input'];
};


export type QueryGetProductsAsyncArgs = {
  userId: Scalars['Int']['input'];
};


export type QueryGetProductsWithFilterAsyncArgs = {
  filter: ProductFilterInput;
  page: Scalars['Int']['input'];
  pageSize: Scalars['Int']['input'];
};


export type QueryGetSearchProductAsyncArgs = {
  searchTerm: Scalars['String']['input'];
};


export type QueryGetUserAddressesAsyncArgs = {
  userId: Scalars['Long']['input'];
};


export type QueryGetUserLoginAsyncArgs = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type QueryGetProductReviewsArgs = {
  productId: Scalars['Long']['input'];
};

export type RatingBreakdownDto = {
  __typename?: 'RatingBreakdownDto';
  count: Scalars['Int']['output'];
  stars: Scalars['Int']['output'];
};

export type ResponseUserModel = {
  __typename?: 'ResponseUserModel';
  addressId?: Maybe<Scalars['Long']['output']>;
  email: Scalars['String']['output'];
  firstName?: Maybe<Scalars['String']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
};

export type ReviewImageInput = {
  imageData: Scalars['ByteArray']['input'];
  imageId?: InputMaybe<Scalars['ID']['input']>;
  mimeType: Scalars['String']['input'];
  reviewId?: InputMaybe<Scalars['ID']['input']>;
};

export type SearchProductModel = {
  __typename?: 'SearchProductModel';
  category?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  discount?: Maybe<Scalars['Decimal']['output']>;
  id: Scalars['Int']['output'];
  imageData?: Maybe<Scalars['String']['output']>;
  mimeType?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  price: Scalars['Decimal']['output'];
  totalRank: Scalars['Int']['output'];
};

export type ServiceResponseOfAddressModel = {
  __typename?: 'ServiceResponseOfAddressModel';
  data?: Maybe<AddressModel>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfBoolean = {
  __typename?: 'ServiceResponseOfBoolean';
  data: Scalars['Boolean']['output'];
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfEcomProductModel = {
  __typename?: 'ServiceResponseOfEcomProductModel';
  data?: Maybe<EcomProductModel>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfIEnumerableOfOrderModel = {
  __typename?: 'ServiceResponseOfIEnumerableOfOrderModel';
  data?: Maybe<Array<Maybe<OrderModel>>>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfListOfAddressModel = {
  __typename?: 'ServiceResponseOfListOfAddressModel';
  data?: Maybe<Array<Maybe<AddressModel>>>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfListOfAvailableOffersModel = {
  __typename?: 'ServiceResponseOfListOfAvailableOffersModel';
  data?: Maybe<Array<Maybe<AvailableOffersModel>>>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfListOfDashboardWidgetModel = {
  __typename?: 'ServiceResponseOfListOfDashboardWidgetModel';
  data?: Maybe<Array<Maybe<DashboardWidgetModel>>>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfListOfEcomAdminPromotionalContentModel = {
  __typename?: 'ServiceResponseOfListOfEcomAdminPromotionalContentModel';
  data?: Maybe<Array<Maybe<EcomAdminPromotionalContentModel>>>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfListOfEcomProductModel = {
  __typename?: 'ServiceResponseOfListOfEcomProductModel';
  data?: Maybe<Array<Maybe<EcomProductModel>>>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfListOfOrderDetailsResponse = {
  __typename?: 'ServiceResponseOfListOfOrderDetailsResponse';
  data?: Maybe<Array<Maybe<OrderDetailsResponse>>>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfListOfSearchProductModel = {
  __typename?: 'ServiceResponseOfListOfSearchProductModel';
  data?: Maybe<Array<Maybe<SearchProductModel>>>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfOrderModel = {
  __typename?: 'ServiceResponseOfOrderModel';
  data?: Maybe<OrderModel>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfPaginatedResultOfEcomProductModel = {
  __typename?: 'ServiceResponseOfPaginatedResultOfEcomProductModel';
  data?: Maybe<PaginatedResultOfEcomProductModel>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfProductImage = {
  __typename?: 'ServiceResponseOfProductImage';
  data?: Maybe<ProductImage>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfProductModel = {
  __typename?: 'ServiceResponseOfProductModel';
  data?: Maybe<ProductModel>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfResponseUserModel = {
  __typename?: 'ServiceResponseOfResponseUserModel';
  data?: Maybe<ResponseUserModel>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfString = {
  __typename?: 'ServiceResponseOfString';
  data?: Maybe<Scalars['String']['output']>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfUpdateProductModel = {
  __typename?: 'ServiceResponseOfUpdateProductModel';
  data?: Maybe<UpdateProductModel>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type UpdateProductModel = {
  __typename?: 'UpdateProductModel';
  category?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  discount?: Maybe<Scalars['Decimal']['output']>;
  id: Scalars['Int']['output'];
  isAvailable?: Maybe<Scalars['Boolean']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  price?: Maybe<Scalars['Decimal']['output']>;
  skuID?: Maybe<Scalars['String']['output']>;
  stock?: Maybe<Scalars['Int']['output']>;
  supplier?: Maybe<Scalars['String']['output']>;
};

export type UpdateProductModelInput = {
  /** The category of the product. */
  category?: InputMaybe<Scalars['String']['input']>;
  /** The description of the product. */
  description?: InputMaybe<Scalars['String']['input']>;
  /** The discount applied to the product. */
  discount?: InputMaybe<Scalars['Decimal']['input']>;
  /** The ID of the product to update. */
  id: Scalars['ID']['input'];
  /** Indicates if the product is available. */
  isAvailable?: InputMaybe<Scalars['Boolean']['input']>;
  /** The name of the product. */
  name?: InputMaybe<Scalars['String']['input']>;
  /** The price of the product. */
  price?: InputMaybe<Scalars['Decimal']['input']>;
  /** The SKU ID of the product. */
  skuID?: InputMaybe<Scalars['String']['input']>;
  /** The stock quantity of the product. */
  stock?: InputMaybe<Scalars['Int']['input']>;
  /** The supplier of the product. */
  supplier?: InputMaybe<Scalars['String']['input']>;
};

export type UserModelInput = {
  addressId?: InputMaybe<Scalars['Long']['input']>;
  /** The date and time when the user was created. */
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  /** The email address of the user. */
  email: Scalars['String']['input'];
  /** The first name of the user. */
  firstName?: InputMaybe<Scalars['String']['input']>;
  isActive: Scalars['Boolean']['input'];
  /** The last name of the user. */
  lastName?: InputMaybe<Scalars['String']['input']>;
  /** The password of the user. */
  password: Scalars['String']['input'];
  /** The Phone Number of the user. */
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  /** For Internal Use. */
  role?: InputMaybe<Scalars['String']['input']>;
  /** The date and time when the user was last updated. */
  updatedAt?: InputMaybe<Scalars['DateTime']['input']>;
};
