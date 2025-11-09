import style from "../../CSS/Cart.module.css";
import CartItem from "./CartItem";
import type { RootState } from "../../ReduxStore/store";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useCreateNewOrderMutation } from "../../Graphql/Generated/createNewOrder.generated";
import { toast } from "react-toastify";
import { useAuth } from "../../Components/useAuthHook";
import { OrderAddressInput } from "../../Graphql/Generated/graphql";
import { useState } from "react";
import { Tooltip } from '@mui/material';


function ViewCart() {
  const navigate = useNavigate();
  const cartItems = useSelector(
    (state: RootState) => state.persistedCartReducer.cartReducer.items
  );
  const [address, setAddress] =  useState<OrderAddressInput>({} as OrderAddressInput);

  const totalAmount = cartItems.reduce(
    (total, item) =>
      total +
      (item?.price || 0 - (item?.price || (0 * (item.discount || 0)) / 100)) *
        item.quantity,
    0
  );
  const totalDiscount = cartItems.reduce(
    (total, item) =>
      total +
      (((item?.price || 0) * (item.discount || 0)) / 100) * item.quantity,
    0
  );
  const shiipingAmount = totalAmount > 500 ? 0 : 50;

  const [addUserDetails] = useCreateNewOrderMutation({
    onCompleted: () => {
      toast.success("Order Placed Successfully!");
      navigate("/login");
    },
    onError: (error) => {
      toast.error(`Errort: ${error}`);
    },
  });
  const userId = useAuth();
  const buymoreAmt = cartItems.length > 1 ? 50 : 0;
  function handlePlaceOrder(): void {
   navigate("/checkout");
   addUserDetails({
    variables: {
     orderInput : {
      customerId : userId?.toString() || "",
       orderItems : cartItems.map((item) => ({
        productId : item?.id || "",
        quantity : item?.quantity || 0,
        unitPrice : item?.price,
        discountAmount : ((item?.price || 0) * (item?.discount || 0)) / 100,
        variantId : null,
        taxAmount : totalAmount * 0.18,
       })),
       shippingAmount : shiipingAmount,
       shippingMethod : null,
       orderAddresses : 
        [{
          addressTypeId : 1,
          firstName : "John",
          lastName : "Doe",
          email:"abc",
          phone: "1234567890",
          addressLine1 : "123, Main Street",
          addressLine2 : "",
          city : "City",
          state : "State",
          country : "Country",
          postalCode: "416120"
        } as unknown as OrderAddressInput],
      },
    },
  });
  }

  // 🔹 Fallback for formatted display
  const renderAddress = () => {
    if (!address || address.addressLine1 == undefined)
      {return <span className={style.noAddress}>No Address Selected</span>;}
      else{
    return (
      <span>
        {address.addressLine1}, {address.city}, {address.state} - {address.postalCode}
      </span>
    );}
  };


  return (
    <div className={style.cartContainer}>
      {cartItems && cartItems.length > 0 ?

      (
      <><div>
            <div className={style.address}>
              <p>Deliver to:  {renderAddress()}</p>
              <button className={style.AddAddressBtn} >Add Address</button>
            </div>
            <div className={style.cartItems}>
              <div>
                {cartItems && cartItems.length > 0 && (
                  cartItems.map((item) => (
                    <CartItem key={item.id} cartItems={item} />
                  ))
                )}
              </div>
            </div>
            <div className={style.placeOrder}>
            <Tooltip title="Please Add Address to Place Order">
  <span>
                <button  className={`${style.placeOrderBtn} ${!address ? style.disabledBtn : ""}`} 
                         onClick={() => handlePlaceOrder()}
                         disabled={!address || address.email === undefined} 
                         >Place Order</button>
                           </span>
</Tooltip>
              </div>
          </div><div>
              <div id={style.billingDetails}>
                <h2>PRICE DETAILES</h2>
                <table>
                  <tbody>
                    <tr>
                      <td className={style.priceDetailsItem}>
                        Price ({cartItems.length} items)
                      </td>
                      <td className={style.priceDetailsPrice}>
                        &#8377;{totalAmount}
                      </td>
                    </tr>

                    <tr>
                      <td className={style.priceDetailsItem}>Discount</td>
                      <td className={style.priceDetailsPrice}>
                        -&#8377;{Math.round(totalDiscount)}
                      </td>
                    </tr>

                    {cartItems.length > 1 && (
                      <tr>
                        <td className={style.priceDetailsItem}>
                          Buy more & save more
                        </td>
                        <td className={style.priceDetailsPrice}>
                          -&#8377;{buymoreAmt}
                        </td>
                      </tr>
                    )}

                    <tr>
                      <td className={style.priceDetailsItem}>Coupons for you</td>
                      <td className={style.priceDetailsPrice}>
                        -&#8377;{Math.round(totalDiscount)}
                      </td>
                    </tr>

                    <tr>
                      <td className={style.priceDetailsItem}>Platform Fee</td>
                      <td className={style.priceDetailsPrice}>
                        -&#8377;{Math.round(totalDiscount)}
                      </td>
                    </tr>
                    <tr>
                      <td className={style.totalAmountText}>Total Amount:</td>
                      <td className={`${style.totalAmount} ${style.priceDetailsPrice}`}>
                        &#8377;{Math.round(totalAmount - totalDiscount - buymoreAmt)}
                      </td>
                    </tr>
                  </tbody>
                </table>
                <span className={style.finalSaving}>
                  You will save &#8377;{Math.round(totalDiscount + buymoreAmt)} on
                  this order
                </span>
              </div>
            </div>
            <div className={style.footer}>
              <hr />
              Policies:Returns Policy | Terms of use | Security Privacy © 2025-26 Ecommerce.com
            </div>
            </>
):
(
  <div className={style.emptyCart}>
    <p>Cart is Empty- Change It Letter _DEV</p>
    <img src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExMjIwc29rOWJ5NmduOG8wNTdpeTJsa2NnaGc3emZhN25uM3A0cmVyNCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/giXLnhxp60zEEIkq8K/giphy.gif" alt="" /></div>
)}       <hr />
    </div>
  );
}

export default ViewCart;
