import * as Types from '../Generated/graphql';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type GetEcomProductsQueryVariables = Types.Exact<{
  category: Array<Types.Scalars['String']['input']> | Types.Scalars['String']['input'];
  limit: Types.Scalars['Int']['input'];
}>;


export type GetEcomProductsQuery = { __typename?: 'Query', GetEcomProductsAsync: { __typename?: 'ServiceResponseOfListOfEcomProductModel', success: boolean, message: string, data?: Array<{ __typename?: 'EcomProductModel', id?: number | null, discount?: any | null, name: string, price: any, description?: string | null, isAvailable: boolean, category?: string | null, productImages?: Array<{ __typename?: 'GetProductImageModel', id?: number | null, imageData?: string | null, mimeType?: string | null }> | null } | null> | null } };


export const GetEcomProductsDocument = gql`
    query GetEcomProducts($category: [String!]!, $limit: Int!) {
  GetEcomProductsAsync(category: $category, limit: $limit) {
    success
    message
    data {
      id
      discount
      name
      price
      description
      isAvailable
      category
      productImages {
        id
        imageData
        mimeType
      }
    }
  }
}
    `;

/**
 * __useGetEcomProductsQuery__
 *
 * To run a query within a React component, call `useGetEcomProductsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetEcomProductsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetEcomProductsQuery({
 *   variables: {
 *      category: // value for 'category'
 *      limit: // value for 'limit'
 *   },
 * });
 */
export function useGetEcomProductsQuery(baseOptions: Apollo.QueryHookOptions<GetEcomProductsQuery, GetEcomProductsQueryVariables> & ({ variables: GetEcomProductsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetEcomProductsQuery, GetEcomProductsQueryVariables>(GetEcomProductsDocument, options);
      }
export function useGetEcomProductsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetEcomProductsQuery, GetEcomProductsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetEcomProductsQuery, GetEcomProductsQueryVariables>(GetEcomProductsDocument, options);
        }
export function useGetEcomProductsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetEcomProductsQuery, GetEcomProductsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetEcomProductsQuery, GetEcomProductsQueryVariables>(GetEcomProductsDocument, options);
        }
export type GetEcomProductsQueryHookResult = ReturnType<typeof useGetEcomProductsQuery>;
export type GetEcomProductsLazyQueryHookResult = ReturnType<typeof useGetEcomProductsLazyQuery>;
export type GetEcomProductsSuspenseQueryHookResult = ReturnType<typeof useGetEcomProductsSuspenseQuery>;
export type GetEcomProductsQueryResult = Apollo.QueryResult<GetEcomProductsQuery, GetEcomProductsQueryVariables>;