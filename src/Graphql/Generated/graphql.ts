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
  DateTime: { input: any; output: any; }
  Decimal: { input: any; output: any; }
  Upload: { input: any; output: any; }
};

export type AddProductImageInput = {
  id?: InputMaybe<Scalars['Int']['input']>;
  imageData?: InputMaybe<Array<Scalars['Byte']['input']>>;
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

/** Defines when a policy shall be executed. */
export enum ApplyPolicy {
  /** After the resolver was executed. */
  AfterResolver = 'AFTER_RESOLVER',
  /** Before the resolver was executed. */
  BeforeResolver = 'BEFORE_RESOLVER',
  /** The policy is applied in the validation step before the execution. */
  Validation = 'VALIDATION'
}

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

export type EcomAdminPromotionalContentModel = {
  __typename?: 'EcomAdminPromotionalContentModel';
  category: Scalars['String']['output'];
  displayLocation: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  imageData: Scalars['String']['output'];
  mimeType: Scalars['String']['output'];
  promotionalType: Scalars['String']['output'];
};

export type EcomProductModel = {
  __typename?: 'EcomProductModel';
  category?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  discount?: Maybe<Scalars['Decimal']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  isAvailable: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  price: Scalars['Decimal']['output'];
  productImages?: Maybe<Array<GetProductImageModel>>;
  skuID: Scalars['String']['output'];
  stock: Scalars['Int']['output'];
  supplier: Scalars['String']['output'];
};

export type GetProductImageModel = {
  __typename?: 'GetProductImageModel';
  id?: Maybe<Scalars['Int']['output']>;
  imageData?: Maybe<Scalars['String']['output']>;
  mimeType?: Maybe<Scalars['String']['output']>;
  productId?: Maybe<Scalars['Int']['output']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  addProduct: ServiceResponseOfProductModel;
  addUsers: QlResponseUserModel;
  deleteProduct: ServiceResponseOfString;
  updateProduct: ServiceResponseOfUpdateProductModel;
  uploadProductImage: ServiceResponseOfProductImage;
};


export type MutationAddProductArgs = {
  productModel: AddProductInput;
};


export type MutationAddUsersArgs = {
  userInput: UserModelInput;
};


export type MutationDeleteProductArgs = {
  productId: Scalars['Int']['input'];
};


export type MutationUpdateProductArgs = {
  updateProductModel: UpdateProductModelInput;
};


export type MutationUploadProductImageArgs = {
  file: Scalars['Upload']['input'];
  productId: Scalars['Int']['input'];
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

export type ProductImage = {
  __typename?: 'ProductImage';
  id: Scalars['Int']['output'];
  imageData?: Maybe<Array<Scalars['Byte']['output']>>;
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

export type QlResponseUserModel = {
  __typename?: 'QLResponseUserModel';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  email: Scalars['String']['output'];
  firstName?: Maybe<Scalars['String']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type Query = {
  __typename?: 'Query';
  GetAvailableOffers: ServiceResponseOfListOfAvailableOffersModel;
  GetEcomAdminPromotionalContentsAsync: ServiceResponseOfListOfEcomAdminPromotionalContentModel;
  GetEcomProductByIdAsync: ServiceResponseOfEcomProductModel;
  GetEcomProductsAsync: ServiceResponseOfListOfEcomProductModel;
  GetProductsAsync: Array<ProductModel>;
  GetSearchProductAsync: ServiceResponseOfListOfSearchProductModel;
  GetUserLoginAsync: Scalars['String']['output'];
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


export type QueryGetProductsAsyncArgs = {
  userId: Scalars['Int']['input'];
};


export type QueryGetSearchProductAsyncArgs = {
  searchTerm: Scalars['String']['input'];
};


export type QueryGetUserLoginAsyncArgs = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type SearchProductModel = {
  __typename?: 'SearchProductModel';
  category: Scalars['String']['output'];
  description: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  rank: Scalars['Int']['output'];
};

export type ServiceResponseOfEcomProductModel = {
  __typename?: 'ServiceResponseOfEcomProductModel';
  data?: Maybe<EcomProductModel>;
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type ServiceResponseOfListOfAvailableOffersModel = {
  __typename?: 'ServiceResponseOfListOfAvailableOffersModel';
  data?: Maybe<Array<Maybe<AvailableOffersModel>>>;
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

export type ServiceResponseOfListOfSearchProductModel = {
  __typename?: 'ServiceResponseOfListOfSearchProductModel';
  data?: Maybe<Array<Maybe<SearchProductModel>>>;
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
  category?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  discount?: InputMaybe<Scalars['Decimal']['input']>;
  id: Scalars['Int']['input'];
  isAvailable?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Decimal']['input']>;
  skuID?: InputMaybe<Scalars['String']['input']>;
  stock?: InputMaybe<Scalars['Int']['input']>;
  supplier?: InputMaybe<Scalars['String']['input']>;
};

export type UserModelInput = {
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  email: Scalars['String']['input'];
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  password: Scalars['String']['input'];
  updatedAt?: InputMaybe<Scalars['DateTime']['input']>;
};
