import * as Types from '../Generated/graphql';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type GetEcomProductByIdAsyncQueryVariables = Types.Exact<{
  productId: Types.Scalars['Int']['input'];
}>;


export type GetEcomProductByIdAsyncQuery = { __typename?: 'Query', GetEcomProductByIdAsync: { __typename?: 'ServiceResponseOfEcomProductModel', success: boolean, message: string, data?: { __typename?: 'EcomProductModel', id?: number | null, name: string, description?: string | null, price: any, discount?: any | null, category?: string | null, supplier: string, createdAt?: any | null, productImages?: Array<{ __typename?: 'GetProductImageModel', id?: number | null, imageData?: string | null, mimeType?: string | null }> | null, productAttributes?: Array<{ __typename?: 'ProductAttributesModel', id: any, attributeName: string, attributeValue: string }> | null } | null } };


export const GetEcomProductByIdAsyncDocument = gql`
    query GetEcomProductByIdAsync($productId: Int!) {
  GetEcomProductByIdAsync(productId: $productId) {
    success
    message
    data {
      id
      name
      description
      price
      discount
      category
      supplier
      createdAt
      productImages {
        id
        imageData
        mimeType
      }
      productAttributes {
        id
        attributeName
        attributeValue
      }
    }
  }
}
    `;

/**
 * __useGetEcomProductByIdAsyncQuery__
 *
 * To run a query within a React component, call `useGetEcomProductByIdAsyncQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetEcomProductByIdAsyncQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetEcomProductByIdAsyncQuery({
 *   variables: {
 *      productId: // value for 'productId'
 *   },
 * });
 */
export function useGetEcomProductByIdAsyncQuery(baseOptions: Apollo.QueryHookOptions<GetEcomProductByIdAsyncQuery, GetEcomProductByIdAsyncQueryVariables> & ({ variables: GetEcomProductByIdAsyncQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetEcomProductByIdAsyncQuery, GetEcomProductByIdAsyncQueryVariables>(GetEcomProductByIdAsyncDocument, options);
      }
export function useGetEcomProductByIdAsyncLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetEcomProductByIdAsyncQuery, GetEcomProductByIdAsyncQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetEcomProductByIdAsyncQuery, GetEcomProductByIdAsyncQueryVariables>(GetEcomProductByIdAsyncDocument, options);
        }
export function useGetEcomProductByIdAsyncSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetEcomProductByIdAsyncQuery, GetEcomProductByIdAsyncQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetEcomProductByIdAsyncQuery, GetEcomProductByIdAsyncQueryVariables>(GetEcomProductByIdAsyncDocument, options);
        }
export type GetEcomProductByIdAsyncQueryHookResult = ReturnType<typeof useGetEcomProductByIdAsyncQuery>;
export type GetEcomProductByIdAsyncLazyQueryHookResult = ReturnType<typeof useGetEcomProductByIdAsyncLazyQuery>;
export type GetEcomProductByIdAsyncSuspenseQueryHookResult = ReturnType<typeof useGetEcomProductByIdAsyncSuspenseQuery>;
export type GetEcomProductByIdAsyncQueryResult = Apollo.QueryResult<GetEcomProductByIdAsyncQuery, GetEcomProductByIdAsyncQueryVariables>;