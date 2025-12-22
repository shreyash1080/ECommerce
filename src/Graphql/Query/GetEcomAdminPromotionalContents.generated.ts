import * as Types from '../Generated/graphql';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type GetEcomAdminPromotionalContentsAsyncQueryVariables = Types.Exact<{
  displayLocation: Types.Scalars['String']['input'];
}>;


export type GetEcomAdminPromotionalContentsAsyncQuery = { __typename?: 'Query', GetEcomAdminPromotionalContentsAsync: { __typename?: 'ServiceResponseOfListOfEcomAdminPromotionalContentModel', success: boolean, message: string, data?: Array<{ __typename?: 'EcomAdminPromotionalContentModel', id: number, imageData: string, mimeType: string, promotionalType: string, category: string, displayLocation: string } | null> | null } };


export const GetEcomAdminPromotionalContentsAsyncDocument = gql`
    query GetEcomAdminPromotionalContentsAsync($displayLocation: String!) {
  GetEcomAdminPromotionalContentsAsync(displayLocation: $displayLocation) {
    success
    message
    data {
      id
      imageData
      mimeType
      promotionalType
      category
      displayLocation
    }
  }
}
    `;

/**
 * __useGetEcomAdminPromotionalContentsAsyncQuery__
 *
 * To run a query within a React component, call `useGetEcomAdminPromotionalContentsAsyncQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetEcomAdminPromotionalContentsAsyncQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetEcomAdminPromotionalContentsAsyncQuery({
 *   variables: {
 *      displayLocation: // value for 'displayLocation'
 *   },
 * });
 */
export function useGetEcomAdminPromotionalContentsAsyncQuery(baseOptions: Apollo.QueryHookOptions<GetEcomAdminPromotionalContentsAsyncQuery, GetEcomAdminPromotionalContentsAsyncQueryVariables> & ({ variables: GetEcomAdminPromotionalContentsAsyncQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetEcomAdminPromotionalContentsAsyncQuery, GetEcomAdminPromotionalContentsAsyncQueryVariables>(GetEcomAdminPromotionalContentsAsyncDocument, options);
      }
export function useGetEcomAdminPromotionalContentsAsyncLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetEcomAdminPromotionalContentsAsyncQuery, GetEcomAdminPromotionalContentsAsyncQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetEcomAdminPromotionalContentsAsyncQuery, GetEcomAdminPromotionalContentsAsyncQueryVariables>(GetEcomAdminPromotionalContentsAsyncDocument, options);
        }
export function useGetEcomAdminPromotionalContentsAsyncSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetEcomAdminPromotionalContentsAsyncQuery, GetEcomAdminPromotionalContentsAsyncQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetEcomAdminPromotionalContentsAsyncQuery, GetEcomAdminPromotionalContentsAsyncQueryVariables>(GetEcomAdminPromotionalContentsAsyncDocument, options);
        }
export type GetEcomAdminPromotionalContentsAsyncQueryHookResult = ReturnType<typeof useGetEcomAdminPromotionalContentsAsyncQuery>;
export type GetEcomAdminPromotionalContentsAsyncLazyQueryHookResult = ReturnType<typeof useGetEcomAdminPromotionalContentsAsyncLazyQuery>;
export type GetEcomAdminPromotionalContentsAsyncSuspenseQueryHookResult = ReturnType<typeof useGetEcomAdminPromotionalContentsAsyncSuspenseQuery>;
export type GetEcomAdminPromotionalContentsAsyncQueryResult = Apollo.QueryResult<GetEcomAdminPromotionalContentsAsyncQuery, GetEcomAdminPromotionalContentsAsyncQueryVariables>;