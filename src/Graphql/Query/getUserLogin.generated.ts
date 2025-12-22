import * as Types from '../Generated/graphql';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type GetUserLoginQueryVariables = Types.Exact<{
  email: Types.Scalars['String']['input'];
  password: Types.Scalars['String']['input'];
}>;


export type GetUserLoginQuery = { __typename?: 'Query', GetUserLoginAsync: string };


export const GetUserLoginDocument = gql`
    query GetUserLogin($email: String!, $password: String!) {
  GetUserLoginAsync(email: $email, password: $password)
}
    `;

/**
 * __useGetUserLoginQuery__
 *
 * To run a query within a React component, call `useGetUserLoginQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetUserLoginQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetUserLoginQuery({
 *   variables: {
 *      email: // value for 'email'
 *      password: // value for 'password'
 *   },
 * });
 */
export function useGetUserLoginQuery(baseOptions: Apollo.QueryHookOptions<GetUserLoginQuery, GetUserLoginQueryVariables> & ({ variables: GetUserLoginQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetUserLoginQuery, GetUserLoginQueryVariables>(GetUserLoginDocument, options);
      }
export function useGetUserLoginLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetUserLoginQuery, GetUserLoginQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetUserLoginQuery, GetUserLoginQueryVariables>(GetUserLoginDocument, options);
        }
export function useGetUserLoginSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetUserLoginQuery, GetUserLoginQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetUserLoginQuery, GetUserLoginQueryVariables>(GetUserLoginDocument, options);
        }
export type GetUserLoginQueryHookResult = ReturnType<typeof useGetUserLoginQuery>;
export type GetUserLoginLazyQueryHookResult = ReturnType<typeof useGetUserLoginLazyQuery>;
export type GetUserLoginSuspenseQueryHookResult = ReturnType<typeof useGetUserLoginSuspenseQuery>;
export type GetUserLoginQueryResult = Apollo.QueryResult<GetUserLoginQuery, GetUserLoginQueryVariables>;