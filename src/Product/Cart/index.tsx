import { useEffect, useState } from "react";
import style from "../../CSS/Cart.module.css";
import CartItem from "./CartItem";
import type { AppDispatch, RootState } from "../../ReduxStore/store";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useCreateNewOrderMutation } from "../../Graphql/Generated/createNewOrder.generated";
import { toast } from "react-toastify";
import { useAuth } from "../../Components/useAuthHook";
import { OrderAddressInput } from "../../Graphql/Generated/graphql";
import { Tooltip } from "@mui/material";
import { PopUp } from "../../Components/PopUp";
import { AddressFormValues } from "../../Types/AddressFormValues"; // Make sure this path is correct
import { useGetUserAddressesAsyncQuery } from "../../Graphql/Generated/getUserAddressesAsync.generated";
import { AddAddressForm } from "../Profile/AddAddressForm"; // Make sure this path is correct

function ViewCart() {
  const navigate = useNavigate();
  const user = useAuth();
  const cartItems = useSelector(
    (state: RootState) => state.persistedCartReducer.cartReducer.items
  );

  const [address, setAddress] = useState<AddressFormValues | null>(null);
  const [showPopup, setShowPopup] = useState(false);

  const totalAmount = cartItems.reduce((total, item) => {
    if (item.price !== undefined && item.discount !== undefined) {
      const discountedPrice = item.price - (item.price * item.discount) / 100;
      return total + discountedPrice * item.quantity;
    }
    return total;
  }, 0);

  const totalDiscount = cartItems.reduce((total, item) => {
    if (item.price !== undefined && item.discount !== undefined) {
      const discountAmount = (item.price * item.discount) / 100;
      return total + discountAmount * item.quantity;
    }
    return total;
  }, 0);
  const shiipingAmount = totalAmount > 500 ? 0 : 50;
  const buymoreAmt = cartItems.length > 1 ? 50 : 0;
  const finalSubtotal = totalAmount - totalDiscount - buymoreAmt;
  const totalTax = finalSubtotal * 0.18;
  const finalTotal = finalSubtotal + shiipingAmount + totalTax;

  const dispatch = useDispatch<AppDispatch>();
  // --- GraphQL Mutations & Queries ---
  const [createNewOrder] = useCreateNewOrderMutation({
    onCompleted: (data) => {
      const result = data?.createOrder;
      if (result.success) {
        toast.success(result.message);
        navigate("/checkout");
        dispatch({ type: "cart/clearCart" });
      } else {
        toast.error(result.message);
      }
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`);
    },
  });

  const { data, error, loading, refetch } = useGetUserAddressesAsyncQuery({
    variables: {
      UserId: Number(user?.user_id),
    },
    fetchPolicy: "network-only",
    skip: !user,
  });

  useEffect(() => {
    if (
      data?.GetUserAddressesAsync?.data &&
      !address &&
      data.GetUserAddressesAsync.data.length > 0
    ) {
      setAddress(data.GetUserAddressesAsync.data[0] as AddressFormValues);
    }
  }, [data, address]);

  function handlePlaceOrder(): void {
    if (!user?.user_id) {
      toast.error("Please log in to place an order.");
      return;
    }
    if (!address) {
      toast.error("Please select a shipping address.");
      return;
    }

    createNewOrder({
      variables: {
        orderInput: {
          customerId: user.user_id.toString(),
          orderItems: cartItems.map((item) => {
            const itemPrice = item?.price || 0;
            const itemDiscount = item?.discount || 0;
            const itemDiscountAmount = (itemPrice * itemDiscount) / 100;
            const itemTax = (itemPrice - itemDiscountAmount) * 0.18;

            return {
              productId: item?.id?.toString() || "",
              quantity: item?.quantity || 0,
              unitPrice: itemPrice,
              discountAmount: itemDiscountAmount,
              variantId: null,
              taxAmount: itemTax,
            };
          }),
          shippingAmount: shiipingAmount,
          shippingMethod: "Standard",
          orderAddresses: [
            {
              addressTypeId: 1,
              firstName: address.firstName,
              lastName: address.lastName,
              email: address.email,
              phone: address.phone,
              addressLine1: address.addressLine1,
              addressLine2: address.addressLine2 || null,
              city: address.city,
              state: address.state,
              country: "India",
              postalCode: address.postalCode,
            } as OrderAddressInput,
          ],
        },
      },
    });
  }

  const handleAddressAdded = (newAddress: AddressFormValues) => {
    setAddress(newAddress);
    setShowPopup(false);
    refetch();
  };

  const renderAddress = () => {
    if (loading) return <span>Loading address...</span>;
    if (error)
      return <span className={style.noAddress}>Error loading address</span>;
    if (!address) {
      return <span className={style.noAddress}>No Address Selected</span>;
    }
    return (
      <span>
        {address.addressLine1}, {address.city}, {address.state} -{" "}
        {address.postalCode}
      </span>
    );
  };

  if (cartItems.length === 0) {
    return (
      <div className={style.emptyCart}>
        <p>Your Cart is Empty</p>
        <img
          src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExMjIwc29rOWJ5NmduOG8wNTdpeTJsa2NnaGc3emZhN25uM3A0cmVyNCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/giXLnhxp60zEEIkq8K/giphy.gif"
          alt="Empty Cart"
        />
      </div>
    );
  }

  return (
    <div className={style.cartContainer}>
      <>
        <div>
          <div className={style.address}>
            <p>Deliver to: {renderAddress()}</p>
            <button
              className={style.AddAddressBtn}
              onClick={() => setShowPopup(true)}
            >
              {address ? "Change Address" : "Add Address"}
            </button>
          </div>
          <div className={style.cartItems}>
            <div>
              {cartItems.map((item) => (
                <CartItem key={item.id} cartItems={item} />
              ))}
            </div>
          </div>
          <div className={style.placeOrder}>
            <Tooltip
              title={
                !address ? "Please Add Address to Place Order" : "Confirm Order"
              }
            >
              <span>
                <button
                  className={`${style.placeOrderBtn} ${
                    !address ? style.disabledBtn : ""
                  }`}
                  onClick={handlePlaceOrder}
                  disabled={!address}
                >
                  Place Order
                </button>
              </span>
            </Tooltip>
          </div>
        </div>
        <div>
          <div id={style.billingDetails}>
            <h2>PRICE DETAILS</h2>
            <table>
              <tbody>
                <tr>
                  <td className={style.priceDetailsItem}>
                    Price ({cartItems.length} items)
                  </td>
                  <td className={style.priceDetailsPrice}>
                    &#8377;{totalAmount.toFixed(2)}
                  </td>
                </tr>
                <tr>
                  <td className={style.priceDetailsItem}>Discount</td>
                  <td className={style.priceDetailsPrice}>
                    -&#8377;{totalDiscount.toFixed(2)}
                  </td>
                </tr>
                {cartItems.length > 1 && (
                  <tr>
                    <td className={style.priceDetailsItem}>
                      Buy more & save more
                    </td>
                    <td className={style.priceDetailsPrice}>
                      -&#8377;{buymoreAmt.toFixed(2)}
                    </td>
                  </tr>
                )}
                <tr>
                  <td className={style.priceDetailsItem}>Shipping Fee</td>
                  <td className={style.priceDetailsPrice}>
                    &#8377;{shiipingAmount.toFixed(2)}
                  </td>
                </tr>
                <tr>
                  <td className={style.priceDetailsItem}>Tax (18%)</td>
                  <td className={style.priceDetailsPrice}>
                    &#8377;{totalTax.toFixed(2)}
                  </td>
                </tr>
                <tr className={style.totalAmountRow}>
                  <td className={style.totalAmountText}>Total Amount:</td>
                  <td
                    className={`${style.totalAmount} ${style.priceDetailsPrice}`}
                  >
                    &#8377;{finalTotal.toFixed(2)}
                  </td>
                </tr>
              </tbody>
            </table>
            <span className={style.finalSaving}>
              You will save &#8377;{(totalDiscount + buymoreAmt).toFixed(2)} on
              this order
            </span>
          </div>
        </div>
        <div className={style.footer}>
          <hr />
          Policies:Returns Policy | Terms of use | Security Privacy © 2025-26
          Ecommerce.com
        </div>
      </>
      <hr />

      <PopUp display={showPopup} onClose={() => setShowPopup(false)}>
        <AddAddressForm
          onAddressAdded={() => {
            refetch();
            setShowPopup(false);
          }}
        />
      </PopUp>
    </div>
  );
}

export default ViewCart;
