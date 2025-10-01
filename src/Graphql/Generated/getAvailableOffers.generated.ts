import * as Types from './graphql';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type GetAvialbleOffersQueryVariables = Types.Exact<{
  productId: Types.Scalars['Int']['input'];
}>;


export type GetAvialbleOffersQuery = { __typename?: 'Query', GetAvailableOffers: { __typename?: 'ServiceResponseOfListOfAvailableOffersModel', success: boolean, message: string, data?: Array<{ __typename?: 'AvailableOffersModel', offerId: number, supplierId?: number | null, isCardOffer: boolean, cardName?: string | null, startDate: any, endDate?: any | null, minPurchaseAmount?: any | null, maxDiscountAmount?: any | null, createdAt: any, updatedAt: any, categoryName?: string | null, offerName: string, offerCode?: string | null, offerPercentage: any, isForSupplier: boolean, productId?: number | null, isForProduct: boolean, categoryId?: number | null, isForCategory: boolean, isCommon: boolean } | null> | null } };


export const GetAvialbleOffersDocument = gql`
    query GetAvialbleOffers($productId: Int!) {
  GetAvailableOffers(productId: $productId) {
    success
    message
    data {
      offerId
      supplierId
      isCardOffer
      cardName
      startDate
      endDate
      minPurchaseAmount
      maxDiscountAmount
      createdAt
      updatedAt
      categoryName
      offerName
      offerCode
      offerPercentage
      isForSupplier
      productId
      isForProduct
      categoryId
      isForCategory
      isCommon
    }
  }
}
    `;

/**
 * __useGetAvialbleOffersQuery__
 *
 * To run a query within a React component, call `useGetAvialbleOffersQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetAvialbleOffersQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetAvialbleOffersQuery({
 *   variables: {
 *      productId: // value for 'productId'
 *   },
 * });
 */
export function useGetAvialbleOffersQuery(baseOptions: Apollo.QueryHookOptions<GetAvialbleOffersQuery, GetAvialbleOffersQueryVariables> & ({ variables: GetAvialbleOffersQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetAvialbleOffersQuery, GetAvialbleOffersQueryVariables>(GetAvialbleOffersDocument, options);
      }
export function useGetAvialbleOffersLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetAvialbleOffersQuery, GetAvialbleOffersQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetAvialbleOffersQuery, GetAvialbleOffersQueryVariables>(GetAvialbleOffersDocument, options);
        }
export function useGetAvialbleOffersSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetAvialbleOffersQuery, GetAvialbleOffersQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetAvialbleOffersQuery, GetAvialbleOffersQueryVariables>(GetAvialbleOffersDocument, options);
        }
export type GetAvialbleOffersQueryHookResult = ReturnType<typeof useGetAvialbleOffersQuery>;
export type GetAvialbleOffersLazyQueryHookResult = ReturnType<typeof useGetAvialbleOffersLazyQuery>;
export type GetAvialbleOffersSuspenseQueryHookResult = ReturnType<typeof useGetAvialbleOffersSuspenseQuery>;
export type GetAvialbleOffersQueryResult = Apollo.QueryResult<GetAvialbleOffersQuery, GetAvialbleOffersQueryVariables>;