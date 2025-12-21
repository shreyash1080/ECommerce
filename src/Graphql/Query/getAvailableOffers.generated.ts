import * as Types from '../Generated/graphql';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type GetProductOffersQueryVariables = Types.Exact<{
  productId: Types.Scalars['Int']['input'];
}>;


export type GetProductOffersQuery = { __typename?: 'Query', GetAvailableOffers: { __typename?: 'ServiceResponseOfListOfAvailableOffersModel', success: boolean, message: string, data?: Array<{ __typename?: 'AvailableOffersModel', offerId: number, offerName: string, offerDescription?: string | null, discountType: string, discountValue: any, maxDiscountAmount?: any | null, minPurchaseValue?: any | null, minPurchaseQuantity?: number | null, offerCode?: string | null, isForAllProducts: boolean, isForCategory: boolean, categoryName?: string | null, isForProduct: boolean, productId?: number | null, isForBankCard: boolean, bankName?: string | null, cardType?: string | null, startDate: any, endDate: any, isActive: boolean, createdDate: any } | null> | null } };


export const GetProductOffersDocument = gql`
    query GetProductOffers($productId: Int!) {
  GetAvailableOffers(productId: $productId) {
    success
    message
    data {
      offerId
      offerName
      offerDescription
      discountType
      discountValue
      maxDiscountAmount
      minPurchaseValue
      minPurchaseQuantity
      offerCode
      isForAllProducts
      isForCategory
      categoryName
      isForProduct
      productId
      isForBankCard
      bankName
      cardType
      startDate
      endDate
      isActive
      createdDate
    }
  }
}
    `;

/**
 * __useGetProductOffersQuery__
 *
 * To run a query within a React component, call `useGetProductOffersQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetProductOffersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetProductOffersQuery({
 *   variables: {
 *      productId: // value for 'productId'
 *   },
 * });
 */
export function useGetProductOffersQuery(baseOptions: Apollo.QueryHookOptions<GetProductOffersQuery, GetProductOffersQueryVariables> & ({ variables: GetProductOffersQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetProductOffersQuery, GetProductOffersQueryVariables>(GetProductOffersDocument, options);
      }
export function useGetProductOffersLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetProductOffersQuery, GetProductOffersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetProductOffersQuery, GetProductOffersQueryVariables>(GetProductOffersDocument, options);
        }
export function useGetProductOffersSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetProductOffersQuery, GetProductOffersQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetProductOffersQuery, GetProductOffersQueryVariables>(GetProductOffersDocument, options);
        }
export type GetProductOffersQueryHookResult = ReturnType<typeof useGetProductOffersQuery>;
export type GetProductOffersLazyQueryHookResult = ReturnType<typeof useGetProductOffersLazyQuery>;
export type GetProductOffersSuspenseQueryHookResult = ReturnType<typeof useGetProductOffersSuspenseQuery>;
export type GetProductOffersQueryResult = Apollo.QueryResult<GetProductOffersQuery, GetProductOffersQueryVariables>;