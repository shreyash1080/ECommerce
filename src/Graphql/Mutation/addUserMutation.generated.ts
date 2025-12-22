import * as Types from '../Generated/graphql';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type AddEcomUserMutationVariables = Types.Exact<{
  EcomUser: Types.EcomUserInput;
}>;


export type AddEcomUserMutation = { __typename?: 'Mutation', AddEcomUsersAsync: { __typename?: 'ServiceResponseOfResponseUserModel', success: boolean, message: string, data?: { __typename?: 'ResponseUserModel', email: string, firstName?: string | null, lastName?: string | null, addressId?: any | null } | null } };


export const AddEcomUserDocument = gql`
    mutation AddEcomUser($EcomUser: EcomUserInput!) {
  AddEcomUsersAsync(userInput: $EcomUser) {
    success
    message
    data {
      email
      firstName
      lastName
      addressId
    }
  }
}
    `;
export type AddEcomUserMutationFn = Apollo.MutationFunction<AddEcomUserMutation, AddEcomUserMutationVariables>;

/**
 * __useAddEcomUserMutation__
 *
 * To run a mutation, you first call `useAddEcomUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useAddEcomUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [addEcomUserMutation, { data, loading, error }] = useAddEcomUserMutation({
 *   variables: {
 *      EcomUser: // value for 'EcomUser'
 *   },
 * });
 */
export function useAddEcomUserMutation(baseOptions?: Apollo.MutationHookOptions<AddEcomUserMutation, AddEcomUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<AddEcomUserMutation, AddEcomUserMutationVariables>(AddEcomUserDocument, options);
      }
export type AddEcomUserMutationHookResult = ReturnType<typeof useAddEcomUserMutation>;
export type AddEcomUserMutationResult = Apollo.MutationResult<AddEcomUserMutation>;
export type AddEcomUserMutationOptions = Apollo.BaseMutationOptions<AddEcomUserMutation, AddEcomUserMutationVariables>;