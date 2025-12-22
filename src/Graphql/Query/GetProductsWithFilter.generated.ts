import * as Types from '../Generated/graphql';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type GetProductsWithFilterQueryVariables = Types.Exact<{
  filter: Types.ProductFilterInput;
  page: Types.Scalars['Int']['input'];
  pageSize: Types.Scalars['Int']['input'];
}>;


export type GetProductsWithFilterQuery = { __typename?: 'Query', GetProductsWithFilterAsync: { __typename?: 'ServiceResponseOfPaginatedResultOfEcomProductModel', success: boolean, message: string, data?: { __typename?: 'PaginatedResultOfEcomProductModel', totalCount: number, pageNumber: number, pageSize: number, totalPages: number, hasNextPage: boolean, items: Array<{ __typename?: 'EcomProductModel', id?: number | null, name: string, price: any, discount?: any | null, description?: string | null, category?: string | null, skuID: string, supplier: string, productImages?: Array<{ __typename?: 'GetProductImageModel', id?: number | null, imageData?: string | null, mimeType?: string | null }> | null }> } | null } };


export const GetProductsWithFilterDocument = gql`
    query GetProductsWithFilter($filter: ProductFilterInput!, $page: Int!, $pageSize: Int!) {
  GetProductsWithFilterAsync(filter: $filter, page: $page, pageSize: $pageSize) {
    success
    message
    data {
      totalCount
      pageNumber
      pageSize
      totalPages
      hasNextPage
      items {
        id
        name
        price
        discount
        description
        category
        skuID
        supplier
        productImages {
          id
          imageData
          mimeType
        }
      }
    }
  }
}
    `;

/**
 * __useGetProductsWithFilterQuery__
 *
 * To run a query within a React component, call `useGetProductsWithFilterQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetProductsWithFilterQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetProductsWithFilterQuery({
 *   variables: {
 *      filter: // value for 'filter'
 *      page: // value for 'page'
 *      pageSize: // value for 'pageSize'
 *   },
 * });
 */
export function useGetProductsWithFilterQuery(baseOptions: Apollo.QueryHookOptions<GetProductsWithFilterQuery, GetProductsWithFilterQueryVariables> & ({ variables: GetProductsWithFilterQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetProductsWithFilterQuery, GetProductsWithFilterQueryVariables>(GetProductsWithFilterDocument, options);
      }
export function useGetProductsWithFilterLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetProductsWithFilterQuery, GetProductsWithFilterQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetProductsWithFilterQuery, GetProductsWithFilterQueryVariables>(GetProductsWithFilterDocument, options);
        }
export function useGetProductsWithFilterSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetProductsWithFilterQuery, GetProductsWithFilterQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetProductsWithFilterQuery, GetProductsWithFilterQueryVariables>(GetProductsWithFilterDocument, options);
        }
export type GetProductsWithFilterQueryHookResult = ReturnType<typeof useGetProductsWithFilterQuery>;
export type GetProductsWithFilterLazyQueryHookResult = ReturnType<typeof useGetProductsWithFilterLazyQuery>;
export type GetProductsWithFilterSuspenseQueryHookResult = ReturnType<typeof useGetProductsWithFilterSuspenseQuery>;
export type GetProductsWithFilterQueryResult = Apollo.QueryResult<GetProductsWithFilterQuery, GetProductsWithFilterQueryVariables>;