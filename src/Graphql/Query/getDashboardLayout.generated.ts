import * as Types from '../Generated/graphql';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type GetDashboardLayoutQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type GetDashboardLayoutQuery = { __typename?: 'Query', GetDashboardLayoutAsync: { __typename?: 'ServiceResponseOfListOfDashboardWidgetModel', success: boolean, message: string, data?: Array<{ __typename?: 'DashboardWidgetModel', id: number, title: string, widgetType: string, categories: string, limit: number, sortOrder: number, isActive: boolean, activeFrom?: any | null, activeTo?: any | null } | null> | null } };


export const GetDashboardLayoutDocument = gql`
    query GetDashboardLayout {
  GetDashboardLayoutAsync {
    success
    message
    data {
      id
      title
      widgetType
      categories
      limit
      sortOrder
      isActive
      activeFrom
      activeTo
    }
  }
}
    `;

/**
 * __useGetDashboardLayoutQuery__
 *
 * To run a query within a React component, call `useGetDashboardLayoutQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetDashboardLayoutQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetDashboardLayoutQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetDashboardLayoutQuery(baseOptions?: Apollo.QueryHookOptions<GetDashboardLayoutQuery, GetDashboardLayoutQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetDashboardLayoutQuery, GetDashboardLayoutQueryVariables>(GetDashboardLayoutDocument, options);
      }
export function useGetDashboardLayoutLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetDashboardLayoutQuery, GetDashboardLayoutQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetDashboardLayoutQuery, GetDashboardLayoutQueryVariables>(GetDashboardLayoutDocument, options);
        }
export function useGetDashboardLayoutSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetDashboardLayoutQuery, GetDashboardLayoutQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetDashboardLayoutQuery, GetDashboardLayoutQueryVariables>(GetDashboardLayoutDocument, options);
        }
export type GetDashboardLayoutQueryHookResult = ReturnType<typeof useGetDashboardLayoutQuery>;
export type GetDashboardLayoutLazyQueryHookResult = ReturnType<typeof useGetDashboardLayoutLazyQuery>;
export type GetDashboardLayoutSuspenseQueryHookResult = ReturnType<typeof useGetDashboardLayoutSuspenseQuery>;
export type GetDashboardLayoutQueryResult = Apollo.QueryResult<GetDashboardLayoutQuery, GetDashboardLayoutQueryVariables>;