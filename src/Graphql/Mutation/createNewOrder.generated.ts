import * as Types from '../Generated/graphql';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
const defaultOptions = {} as const;
export type CreateNewOrderMutationVariables = Types.Exact<{
  orderInput: Types.OrderInput;
}>;


export type CreateNewOrderMutation = { __typename?: 'Mutation', createOrder: { __typename?: 'ServiceResponseOfOrderModel', success: boolean, message: string, data?: { __typename?: 'OrderModel', orderId: any, customerId: any, orderDate: any, orderStatusId: any, paymentMethodId: any, paymentStatusId: any, shippingAmount: any, orderStatus: { __typename?: 'OrderStatusTypeModel', name: string }, orderItems: Array<{ __typename?: 'OrderItemModel', orderItemId: any, productId: any, quantity: number, unitPrice: any }>, orderAddresses: Array<{ __typename?: 'OrderAddressModel', addressId: any, addressTypeId: any, firstName: string, addressLine1: string, city: string }> } | null } };


export const CreateNewOrderDocument = gql`
    mutation CreateNewOrder($orderInput: OrderInput!) {
  createOrder(orderInput: $orderInput) {
    success
    message
    data {
      orderId
      customerId
      orderDate
      orderStatusId
      paymentMethodId
      paymentStatusId
      shippingAmount
      orderStatus {
        name
      }
      orderItems {
        orderItemId
        productId
        quantity
        unitPrice
      }
      orderAddresses {
        addressId
        addressTypeId
        firstName
        addressLine1
        city
      }
    }
  }
}
    `;
export type CreateNewOrderMutationFn = Apollo.MutationFunction<CreateNewOrderMutation, CreateNewOrderMutationVariables>;

/**
 * __useCreateNewOrderMutation__
 *
 * To run a mutation, you first call `useCreateNewOrderMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateNewOrderMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createNewOrderMutation, { data, loading, error }] = useCreateNewOrderMutation({
 *   variables: {
 *      orderInput: // value for 'orderInput'
 *   },
 * });
 */
export function useCreateNewOrderMutation(baseOptions?: Apollo.MutationHookOptions<CreateNewOrderMutation, CreateNewOrderMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateNewOrderMutation, CreateNewOrderMutationVariables>(CreateNewOrderDocument, options);
      }
export type CreateNewOrderMutationHookResult = ReturnType<typeof useCreateNewOrderMutation>;
export type CreateNewOrderMutationResult = Apollo.MutationResult<CreateNewOrderMutation>;
export type CreateNewOrderMutationOptions = Apollo.BaseMutationOptions<CreateNewOrderMutation, CreateNewOrderMutationVariables>;