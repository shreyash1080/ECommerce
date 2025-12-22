import * as Types from '../Generated/graphql';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type GetOrdersForUserQueryVariables = Types.Exact<{
  UserId: Types.Scalars['Long']['input'];
}>;


export type GetOrdersForUserQuery = { __typename?: 'Query', GetOrdersForUser: { __typename?: 'ServiceResponseOfListOfOrderDetailsResponse', success: boolean, message: string, data?: Array<{ __typename?: 'OrderDetailsResponse', orderId: any, orderDate: any, orderStatusId: any, shippingAmount: any, items: Array<{ __typename?: 'OrderItemResponse', orderItemId: any, productId: any, unitPrice: any, productName: string, description?: string | null, category?: string | null, supplier?: string | null, imageBase64?: string | null }> } | null> | null } };


export const GetOrdersForUserDocument = gql`
    query GetOrdersForUser($UserId: Long!) {
  GetOrdersForUser(userId: $UserId) {
    success
    message
    data {
      orderId
      orderDate
      orderStatusId
      shippingAmount
      items {
        orderItemId
        productId
        unitPrice
        productName
        description
        category
        supplier
        imageBase64
      }
    }
  }
}
    `;

/**
 * __useGetOrdersForUserQuery__
 *
 * To run a query within a React component, call `useGetOrdersForUserQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetOrdersForUserQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetOrdersForUserQuery({
 *   variables: {
 *      UserId: // value for 'UserId'
 *   },
 * });
 */
export function useGetOrdersForUserQuery(baseOptions: Apollo.QueryHookOptions<GetOrdersForUserQuery, GetOrdersForUserQueryVariables> & ({ variables: GetOrdersForUserQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetOrdersForUserQuery, GetOrdersForUserQueryVariables>(GetOrdersForUserDocument, options);
      }
export function useGetOrdersForUserLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetOrdersForUserQuery, GetOrdersForUserQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetOrdersForUserQuery, GetOrdersForUserQueryVariables>(GetOrdersForUserDocument, options);
        }
export function useGetOrdersForUserSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetOrdersForUserQuery, GetOrdersForUserQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetOrdersForUserQuery, GetOrdersForUserQueryVariables>(GetOrdersForUserDocument, options);
        }
export type GetOrdersForUserQueryHookResult = ReturnType<typeof useGetOrdersForUserQuery>;
export type GetOrdersForUserLazyQueryHookResult = ReturnType<typeof useGetOrdersForUserLazyQuery>;
export type GetOrdersForUserSuspenseQueryHookResult = ReturnType<typeof useGetOrdersForUserSuspenseQuery>;
export type GetOrdersForUserQueryResult = Apollo.QueryResult<GetOrdersForUserQuery, GetOrdersForUserQueryVariables>;