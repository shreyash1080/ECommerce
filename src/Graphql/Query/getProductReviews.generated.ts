import * as Types from '../Generated/graphql';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type GetProductReviewsQueryVariables = Types.Exact<{
  productId: Types.Scalars['Long']['input'];
}>;


export type GetProductReviewsQuery = { __typename?: 'Query', getProductReviews: { __typename?: 'ProductReviewsGraphResponse', reviews: Array<{ __typename?: 'ProductReviewDto', reviewId: number, title: string, ratingValue: any, reviewDescription?: string | null, reviewerName: string, reviewDate: any }>, ratingSummary?: { __typename?: 'ProductRatingSummaryDto', avgRating: any, totalReviews: number, breakdown?: Array<{ __typename?: 'RatingBreakdownDto', stars: number, count: number }> | null } | null } };


export const GetProductReviewsDocument = gql`
    query GetProductReviews($productId: Long!) {
  getProductReviews(productId: $productId) {
    reviews {
      reviewId
      title
      ratingValue
      reviewDescription
      reviewerName
      reviewDate
    }
    ratingSummary {
      avgRating
      totalReviews
      breakdown {
        stars
        count
      }
    }
  }
}
    `;

/**
 * __useGetProductReviewsQuery__
 *
 * To run a query within a React component, call `useGetProductReviewsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetProductReviewsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetProductReviewsQuery({
 *   variables: {
 *      productId: // value for 'productId'
 *   },
 * });
 */
export function useGetProductReviewsQuery(baseOptions: Apollo.QueryHookOptions<GetProductReviewsQuery, GetProductReviewsQueryVariables> & ({ variables: GetProductReviewsQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetProductReviewsQuery, GetProductReviewsQueryVariables>(GetProductReviewsDocument, options);
      }
export function useGetProductReviewsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetProductReviewsQuery, GetProductReviewsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetProductReviewsQuery, GetProductReviewsQueryVariables>(GetProductReviewsDocument, options);
        }
export function useGetProductReviewsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetProductReviewsQuery, GetProductReviewsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetProductReviewsQuery, GetProductReviewsQueryVariables>(GetProductReviewsDocument, options);
        }
export type GetProductReviewsQueryHookResult = ReturnType<typeof useGetProductReviewsQuery>;
export type GetProductReviewsLazyQueryHookResult = ReturnType<typeof useGetProductReviewsLazyQuery>;
export type GetProductReviewsSuspenseQueryHookResult = ReturnType<typeof useGetProductReviewsSuspenseQuery>;
export type GetProductReviewsQueryResult = Apollo.QueryResult<GetProductReviewsQuery, GetProductReviewsQueryVariables>;