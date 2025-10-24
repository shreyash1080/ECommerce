import style from "../../CSS/Cart.module.css";
import CartItem from "./CartItem";
import type { RootState } from "../../ReduxStore/store";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function ViewCart() {
  const navigate = useNavigate();
  const cartItems = useSelector(
    (state: RootState) => state.persistedCartReducer.cartReducer.items
  );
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
  const buymoreAmt = cartItems.length > 1 ? 50 : 0;
  function handlePlaceOrder(): void {
   navigate("/checkout");
  }

  return (
    <div className={style.cartContainer}>
      {cartItems && cartItems.length > 0 ?

      (
      <><div>
            <div className={style.address}>
              <p>Deliver to: John Doe, 123, Main Street, City, Country</p>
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
                <button className={style.placeOrderBtn} onClick={() => handlePlaceOrder()}>Place Order</button>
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
