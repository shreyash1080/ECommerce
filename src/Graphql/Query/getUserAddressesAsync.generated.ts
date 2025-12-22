import * as Types from '../Generated/graphql';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type GetUserAddressesAsyncQueryVariables = Types.Exact<{
  UserId: Types.Scalars['Long']['input'];
}>;


export type GetUserAddressesAsyncQuery = { __typename?: 'Query', GetUserAddressesAsync: { __typename?: 'ServiceResponseOfListOfAddressModel', success: boolean, message: string, data?: Array<{ __typename?: 'AddressModel', addressId: any, firstName: string, lastName: string, email: string, phone: string, addressLine1: string, addressLine2?: string | null, city: string, state: string, postalCode: string, country?: string | null } | null> | null } };


export const GetUserAddressesAsyncDocument = gql`
    query GetUserAddressesAsync($UserId: Long!) {
  GetUserAddressesAsync(userId: $UserId) {
    success
    message
    data {
      addressId
      firstName
      lastName
      email
      phone
      addressLine1
      addressLine2
      city
      state
      postalCode
      country
    }
  }
}
    `;

/**
 * __useGetUserAddressesAsyncQuery__
 *
 * To run a query within a React component, call `useGetUserAddressesAsyncQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetUserAddressesAsyncQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetUserAddressesAsyncQuery({
 *   variables: {
 *      UserId: // value for 'UserId'
 *   },
 * });
 */
export function useGetUserAddressesAsyncQuery(baseOptions: Apollo.QueryHookOptions<GetUserAddressesAsyncQuery, GetUserAddressesAsyncQueryVariables> & ({ variables: GetUserAddressesAsyncQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetUserAddressesAsyncQuery, GetUserAddressesAsyncQueryVariables>(GetUserAddressesAsyncDocument, options);
      }
export function useGetUserAddressesAsyncLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetUserAddressesAsyncQuery, GetUserAddressesAsyncQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetUserAddressesAsyncQuery, GetUserAddressesAsyncQueryVariables>(GetUserAddressesAsyncDocument, options);
        }
export function useGetUserAddressesAsyncSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetUserAddressesAsyncQuery, GetUserAddressesAsyncQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetUserAddressesAsyncQuery, GetUserAddressesAsyncQueryVariables>(GetUserAddressesAsyncDocument, options);
        }
export type GetUserAddressesAsyncQueryHookResult = ReturnType<typeof useGetUserAddressesAsyncQuery>;
export type GetUserAddressesAsyncLazyQueryHookResult = ReturnType<typeof useGetUserAddressesAsyncLazyQuery>;
export type GetUserAddressesAsyncSuspenseQueryHookResult = ReturnType<typeof useGetUserAddressesAsyncSuspenseQuery>;
export type GetUserAddressesAsyncQueryResult = Apollo.QueryResult<GetUserAddressesAsyncQuery, GetUserAddressesAsyncQueryVariables>;